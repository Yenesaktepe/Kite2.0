const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = Number(process.env.PORT) || 8080;
const ROOT = __dirname;
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "firebase-applet-config.json"), "utf8"));
const API_KEY = cfg.apiKey;
const FS_BASE = `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/${cfg.firestoreDatabaseId}/documents`;
const BUCKETS = ["meta", "words", "sents", "clouds", "essays"];
function isValidBucketId(id) {
  return typeof id === "string" && (BUCKETS.includes(id) || /^media_([0-9]|[1-3][0-9])$/.test(id));
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".webmanifest": "application/manifest+json; charset=utf-8"
};

const ALLOWED_ORIGINS = new Set([
  "https://kite-274224203396.europe-west3.run.app",
  "https://yenesaktepe.github.io"
]);

function setCors(req, res) {
  const origin = req.headers.origin || "";
  if (ALLOWED_ORIGINS.has(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
}

function sendJson(res, code, obj) {
  const buf = Buffer.from(JSON.stringify(obj), "utf8");
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Content-Length": buf.length
  });
  res.end(buf);
}

/* ---------- Firebase Auth ID Token Verification (with 10m cache) ---------- */
const tokenCache = new Map();
async function verifyToken(token) {
  if (!token || token.length < 20) return null;
  const hash = crypto.createHash("sha256").update(token).digest("hex");
  const hit = tokenCache.get(hash);
  if (hit && hit.exp > Date.now()) return hit.user;
  try {
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: token })
    });
    if (!r.ok) return null;
    const j = await r.json();
    const u = j && Array.isArray(j.users) && j.users[0];
    if (!u || !u.localId) return null;
    const user = { uid: u.localId, email: u.email || "", displayName: u.displayName || "" };
    tokenCache.set(hash, { user, exp: Date.now() + 10 * 60 * 1000 });
    if (tokenCache.size > 200) {
      const firstKey = tokenCache.keys().next().value;
      tokenCache.delete(firstKey);
    }
    return user;
  } catch (_) {
    return null;
  }
}

/* ---------- Per-User Sync Store (Memory + /tmp + Coalesced Firestore) ---------- */
const userStores = new Map(); // uid -> { buckets: {}, hydrated: bool, dirty: Set, flushTimer, lastToken }
const sseClients = new Map(); // uid -> Set<{ res, deviceId }>
let fsQuotaCooldownUntil = 0;

function tmpPath(uid) {
  const safe = String(uid).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64);
  return `/tmp/kite-sync-${safe}.json`;
}

function getStore(uid) {
  let st = userStores.get(uid);
  if (st) return st;
  st = { buckets: {}, hydrated: false, dirty: new Set(), flushTimer: null, lastToken: "" };
  try {
    const p = tmpPath(uid);
    if (fs.existsSync(p)) {
      const parsed = JSON.parse(fs.readFileSync(p, "utf8"));
      if (parsed && typeof parsed === "object") st.buckets = parsed;
    }
  } catch (_) {}
  userStores.set(uid, st);
  return st;
}

function saveTmp(uid, st) {
  try {
    fs.writeFile(tmpPath(uid), JSON.stringify(st.buckets), () => {});
  } catch (_) {}
}

function fsVal(f) {
  if (!f || typeof f !== "object") return undefined;
  if ("stringValue" in f) return f.stringValue;
  if ("integerValue" in f) return Number(f.integerValue);
  if ("doubleValue" in f) return Number(f.doubleValue);
  return undefined;
}

async function hydrateFromFirestore(uid, token) {
  const st = getStore(uid);
  st.lastToken = token;
  if (st.hydrated) return st;
  try {
    const r = await fetch(`${FS_BASE}/users/${uid}/buckets?pageSize=100`, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    if (r.ok) {
      const j = await r.json();
      const docs = j && Array.isArray(j.documents) ? j.documents : [];
      for (const doc of docs) {
        if (!doc || !doc.name || !doc.fields) continue;
        const id = doc.name.split("/").pop();
        if (!isValidBucketId(id)) continue;
        const payload = fsVal(doc.fields.payload);
        const updatedAt = fsVal(doc.fields.updatedAt) || 0;
        const itemCount = fsVal(doc.fields.itemCount) || 0;
        const deviceId = fsVal(doc.fields.deviceId) || "";
        if (typeof payload !== "string") continue;
        const cur = st.buckets[id];
        if (!cur || updatedAt >= (cur.updatedAt || 0)) {
          st.buckets[id] = { id, payload, itemCount, deviceId, updatedAt };
        }
      }
      saveTmp(uid, st);
    }
  } catch (_) {}
  st.hydrated = true;
  return st;
}

function scheduleFirestoreFlush(uid) {
  const st = getStore(uid);
  if (st.flushTimer || !st.dirty.size) return;
  if (Date.now() < fsQuotaCooldownUntil) return;
  st.flushTimer = setTimeout(() => {
    st.flushTimer = null;
    flushToFirestore(uid).catch(() => {});
  }, 15000);
}

async function flushToFirestore(uid) {
  const st = getStore(uid);
  if (!st.dirty.size || !st.lastToken) return;
  if (Date.now() < fsQuotaCooldownUntil) return;
  const ids = Array.from(st.dirty);
  st.dirty.clear();
  for (const id of ids) {
    const b = st.buckets[id];
    if (!b || typeof b.payload !== "string") continue;
    if (Buffer.byteLength(b.payload, "utf8") > 795000) continue;
    try {
      const r = await fetch(`${FS_BASE}/users/${uid}/buckets/${id}`, {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${st.lastToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fields: {
            ownerId: { stringValue: uid },
            bucketId: { stringValue: id },
            payload: { stringValue: b.payload },
            itemCount: { integerValue: String(Math.min(50000, Math.max(0, Math.floor(b.itemCount || 0)))) },
            deviceId: { stringValue: String(b.deviceId || "server").slice(0, 64) },
            updatedAt: { integerValue: String(Math.floor(b.updatedAt || Date.now())) }
          }
        })
      });
      if (r.status === 429) {
        // Respect Firestore daily free-tier quota; pause Firestore writes for 30m while keeping instant SSE sync alive
        fsQuotaCooldownUntil = Date.now() + 30 * 60 * 1000;
        st.dirty.add(id);
        return;
      }
      if (!r.ok && r.status >= 500) {
        st.dirty.add(id);
      }
    } catch (_) {
      st.dirty.add(id);
    }
  }
}

function broadcastUpdate(uid, senderDeviceId, updatedBuckets) {
  const set = sseClients.get(uid);
  if (!set || !set.size) return;
  const msg = `event: update\ndata: ${JSON.stringify({
    deviceId: senderDeviceId,
    buckets: updatedBuckets
  })}\n\n`;
  for (const client of set) {
    if (client.deviceId === senderDeviceId) continue;
    try { client.res.write(msg); } catch (_) { set.delete(client); }
  }
}

function readBody(req, maxBytes = 12 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (c) => {
      total += c.length;
      if (total > maxBytes) { req.destroy(); reject(new Error("too-large")); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function handleApi(req, res, urlObj) {
  setCors(req, res);
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }
  const p = urlObj.pathname;
  if (p === "/api/sync/health") {
    return sendJson(res, 200, { ok: true, ts: Date.now() });
  }

  const authHdr = req.headers.authorization || "";
  const token = authHdr.startsWith("Bearer ") ? authHdr.slice(7).trim() : (urlObj.searchParams.get("token") || "").trim();
  const user = await verifyToken(token);
  if (!user) return sendJson(res, 401, { error: "unauthorized" });

  if (p === "/api/sync/state" && req.method === "GET") {
    const st = await hydrateFromFirestore(user.uid, token);
    return sendJson(res, 200, { ok: true, buckets: st.buckets, serverTime: Date.now() });
  }

  if (p === "/api/sync/push" && req.method === "POST") {
    let body;
    try { body = JSON.parse(await readBody(req)); } catch (_) { return sendJson(res, 400, { error: "invalid-json" }); }
    const deviceId = String(body.deviceId || "dev").slice(0, 64);
    const list = Array.isArray(body.buckets) ? body.buckets : [];
    const st = await hydrateFromFirestore(user.uid, token);
    const now = Date.now();
    const changed = [];
    for (const b of list) {
      if (!b || !isValidBucketId(b.id) || typeof b.payload !== "string") continue;
      const prev = st.buckets[b.id];
      if (prev && prev.payload === b.payload && !body.force) continue;
      const entry = {
        id: b.id,
        payload: b.payload,
        itemCount: Math.min(50000, Math.max(0, Number(b.count) || 0)),
        deviceId,
        updatedAt: now
      };
      st.buckets[b.id] = entry;
      st.dirty.add(b.id);
      changed.push(entry);
    }
    if (changed.length) {
      saveTmp(user.uid, st);
      broadcastUpdate(user.uid, deviceId, changed);
      scheduleFirestoreFlush(user.uid);
    }
    return sendJson(res, 200, { ok: true, updated: changed.length, serverTime: now });
  }

  if (p === "/api/sync/stream" && req.method === "GET") {
    const deviceId = String(urlObj.searchParams.get("deviceId") || "dev").slice(0, 64);
    await hydrateFromFirestore(user.uid, token);
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive",
      "X-Accel-Buffering": "no"
    });
    res.write(`event: ready\ndata: ${JSON.stringify({ ok: true, ts: Date.now() })}\n\n`);
    const client = { res, deviceId };
    let set = sseClients.get(user.uid);
    if (!set) { set = new Set(); sseClients.set(user.uid, set); }
    set.add(client);
    const hb = setInterval(() => {
      try { res.write(": ping\n\n"); } catch (_) { clearInterval(hb); set.delete(client); }
    }, 20000);
    req.on("close", () => {
      clearInterval(hb);
      set.delete(client);
      if (!set.size) sseClients.delete(user.uid);
    });
    return;
  }

  sendJson(res, 404, { error: "not-found" });
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  if (urlObj.pathname.startsWith("/api/sync")) {
    handleApi(req, res, urlObj).catch((err) => {
      console.error("API error:", err);
      if (!res.headersSent) sendJson(res, 500, { error: "server-error" });
    });
    return;
  }

  let rel = urlObj.pathname === "/" ? "index.html" : urlObj.pathname.replace(/^\/+/, "");
  const filePath = path.resolve(ROOT, rel);
  if (!filePath.startsWith(ROOT) || path.basename(filePath).startsWith(".") || rel.startsWith("firestore.rules")) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      fs.readFile(path.join(ROOT, "index.html"), (err2, html) => {
        if (err2) {
          res.writeHead(404, { "Content-Type": "text/plain" });
          res.end("Not found");
          return;
        }
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
        res.end(html);
      });
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const base = path.basename(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": (ext === ".html" || ext === ".webmanifest" || base === "sw.js") ? "no-cache" : "public, max-age=3600"
    });
    res.end(data);
  });
});

process.on("SIGTERM", () => {
  Promise.all(Array.from(userStores.keys()).map(uid => flushToFirestore(uid).catch(() => {})))
    .finally(() => process.exit(0));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Kite server listening on port ${PORT}`);
});
