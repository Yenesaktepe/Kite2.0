<p align="center">
  <img src="assets/kite-logo.png" alt="Kite 2.0 Logo" width="96" style="border-radius:22px">
</p>

<h1 align="center">Kite 2.0</h1>

<p align="center">
  <strong>An Apple-inspired, offline-first English learning studio uniting spaced-repetition vocabulary, thought clouds, context-linked sentences, multi-version essays, editable grammar guides, and a cinematic chapter learning path — synced in real time across all your devices.</strong>
</p>

<p align="center">
  <a href="https://kite-274224203396.europe-west3.run.app">
    <img src="https://img.shields.io/badge/Live%20App-Cloud%20Run-007aff?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Live App (Cloud Run)">
  </a>
  <a href="https://yenesaktepe.github.io/Kite2.0/">
    <img src="https://img.shields.io/badge/GitHub%20Pages-Live-34c759?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">
  </a>
  <img src="https://img.shields.io/badge/Architecture-Offline--First%20PWA-5856d6?style=for-the-badge" alt="Offline-First PWA">
  <img src="https://img.shields.io/badge/Sync-Firebase%20%2B%20Firestore%20%2B%20IDB-ff9500?style=for-the-badge&logo=firebase&logoColor=white" alt="Firebase + Firestore + IndexedDB">
</p>

---

## Overview

**Kite 2.0** is a zero-build, single-file Progressive Web App (`index.html`) crafted with an **iOS Liquid Glass & macOS** design language. Instead of isolating flashcards from real language production, Kite brings together **five interconnected workspaces**, **16+ interactive study plans & exams**, **atmospheric time-of-day visuals**, and a **magnetic chapter-by-chapter learning path** inside one fast, responsive, bilingual (`TR` / `EN`) interface.

---

## Screenshots

| Atmospheric Home Dashboard (Desktop) | iOS Mobile (5-Mode Liquid Glass Bar) |
| :---: | :---: |
| <img src="assets/home-desktop.png" alt="Kite Home Dashboard" width="540"> | <img src="assets/ios-mobile.png" alt="Kite iOS Mobile View" width="220"> |

| Chapter Learning Path & Right-Bottom Words Drawer | Topics & Editable Grammar Guides (5th Mode) |
| :---: | :---: |
| <img src="assets/journey-desktop.png" alt="Kite Chapter Learning Path" width="440"> | <img src="assets/grammar-desktop.png" alt="Kite Grammar Topics Mode" width="440"> |

| Study Plans, Daily Duel & Exam Mode | Times of Day Gallery (9 Atmospheric Scenes) |
| :---: | :---: |
| <img src="assets/study-desktop.png" alt="Kite Study Plans" width="440"> | <img src="assets/times-of-day.png" alt="Kite Times of Day Gallery" width="440"> |

| Minimalist Folders & Sub-Files | Thought Cloud Mode (Drag & Bridge) |
| :---: | :---: |
| <img src="assets/folders-desktop.png" alt="Kite Minimalist Folders" width="440"> | <img src="assets/cloud-desktop.png" alt="Kite Thought Cloud Mode" width="440"> |

| Sentence Mode (Clickable Grammar Tags) | Full-Page Essay Studio (Highlights & Diff) |
| :---: | :---: |
| <img src="assets/sentence-desktop.png" alt="Kite Sentence Mode" width="440"> | <img src="assets/essay-desktop.png" alt="Kite Essay Mode" width="440"> |

---

## Core Features

### 1. Five Connected Learning Modes
Switch seamlessly using the 5-dot swipeable Liquid Glass pill on mobile or the collapsible circular dock on desktop:

- **Words Mode (`Kelimeler`)**: Personal vocabulary studio with **per-meaning senses** — assign a separate translation, synonyms, definition, example sentence, **folder / sub-folder**, and **CEFR level (`A1`–`C2`)** to each meaning of a polysemous word. Includes drag-and-drop / clipboard-paste images, root-to-derivative word linking, uncapped mastery levels (`>10` golden rings), half-height expandable word profiles, and a seamless floating word mini-player.
- **Thought Cloud Mode (`Düşünce Bulutu`)**: Interactive mind-mapping canvas with **touch/drag positioning**, **drag-to-connect linking**, **multiple core hubs**, and cross-hub bridges tied directly to your vocabulary.
- **Sentence Mode (`Cümleler`)**: Write unlimited practice sentences tagged with **Tenses** and **Topics**. Vocabulary words used in a sentence are **automatically linked** to their profiles, and tapping any tense/topic tag opens its full interactive guide.
- **Essay Mode (`Denemeler`)**: Full-page writing studio with custom topics, dates, typography & font-size controls, **multi-color text highlighting**, and multi-version history (`v1`, `v2`, `v3`, …) with **side-by-side diff comparison**.
- **Topics Mode (`Konular`)**: Dedicated 5th workspace featuring built-in & **fully editable** grammar/tense guides (formulas `+ / − / ?`, usage rules, signal words, TTS examples, pro tips, and your own sentences). Add custom topics, customize built-in ones, or reset anytime — all opened as half-height expandable sheets.

### 2. Dual Learning Path (`Yolculuk`) — Road & Chapter Views
Choose between two full-viewport magnetic snap-scrolling (`scroll-snap-type: y mandatory`) layouts in Settings:

- **Chapter View (`Bölüm`)**: Full-bleed high-definition custom backdrops (`1600px` WebP/JPEG), 7 selectable chapter title fonts, long-press/right-click chapter studio menu, **persistent freehand canvas drawing & notes** directly over chapter covers, horizontal swipeable sub-folder rail on mobile, and an automatic circular **Favorites** node per chapter.
  - **Right-Bottom Words Drawer + Floating Image Strip**: Tapping any chapter folder rises a clean, words-only drawer from the bottom-right without obscuring the chapter title or left-side folders, while word preview images float in a separate glassmorphic strip directly above it.
- **Adventure Road (`Yol`)**: Winding SVG trail with circular medallions, golden mastery crowns for completed chapters, and a right-side press-and-scrub preview rail.

### 3. 16+ Interactive Study Plans, Daily Duel & Exam Mode
All sessions launch with half-height setup sheets (folder picker, direction toggle, draggable session-length slider) and open inline on desktop/tablet:

| Category | Study Modes |
| :--- | :--- |
| **Daily & Mixed** | **Daily Duel (`Günlük Kapışma`)** (curated 15-word high-tempo challenge with preview), **Exam Mode** (mixed drills across selected folders or custom-picked words), **CEFR Level Packs** (`A1`–`C2`) |
| **Word Drills** | **Flashcards**, **Multiple-Choice Quiz**, **Image Quiz**, **Writing**, **Listening**, **Matching Pairs**, **True / False**, **60-Second Speed Rush**, **Dictation** |
| **Sentence & Meaning** | **Sentence Builder**, **Cloze / Fill-in-the-Blank**, **Sentence Translation**, **Sentence Listening**, **Synonyms & Antonyms**, **Guided Writing Tasks** |

### 4. Atmospheric Time-of-Day Home, Themes & Kite Wrapped
- **9 Layered Time-of-Day Scenes**: The full-bleed Home hero smoothly adapts across 9 custom atmospheric landscapes (*Midnight, Late Night, Early Morning, Morning, Noon, Afternoon, Late Afternoon, Evening, Night*) and shrinks gracefully on scroll. Browse and preview all 9 scenes anytime in **Settings → Times of Day (`Günün Saatleri`)**.
- **4 Theme Modes & Bilingual UI**: Compact three-dot theme menu (`Light`, `Dark`, `Auto`, `Time of Day / Solar`) plus instant **Turkish / English** interface switching.
- **Kite Wrapped (`İstatistik Analizi`)**: 7-slide Spotify Wrapped-style interactive story highlighting your strongest/hardest words, top folders, CEFR spectrum map, streaks, and all-time study heatmap (`7 Days / 30 Days / All Days`).

### 5. Offline-First PWA & Sharded Real-Time Cloud Sync
- **Works Offline Seamlessly**: Powered by a Service Worker (`sw.js`) and an **IndexedDB local media store** (`kite_media_db_v1`) that safely persists high-res chapter backdrops, canvas drawings, and word images beyond `localStorage` limits, automatically syncing queued edits when back online.
- **Real-Time Multi-Device Sync**: Google Sign-In via Firebase Auth & Cloud Firestore (`kite-db`) with sharded media buckets, tombstone deletion sync across devices, and one-tap manual backup/pull controls.
- **Full JSON & CSV Import / Export**: Round-trip backups covering words, per-meaning senses, folders, sub-files, review statistics, thought clouds, sentences, essays, and custom grammar topics.

---

## Tech Stack & Architecture

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Vanilla HTML5, CSS3 (Glassmorphism, CSS Scroll Snap, Custom Properties), ES6+ JavaScript |
| **Offline & Storage** | Service Worker (`sw.js`) + `localStorage` + IndexedDB (`kite_media_db_v1`) |
| **Authentication & Sync** | Firebase Auth (Google Sign-In) + Cloud Firestore (`kite-db`, sharded buckets + tombstones) |
| **Speech / Audio** | Browser Web Speech API (`speechSynthesis`) |
| **Hosting** | Google Cloud Run (Node.js 22 static server) & GitHub Pages |

---

## Getting Started

### Use Online (Recommended)
- **Cloud Run (with Cloud Sync):** https://kite-274224203396.europe-west3.run.app
- **GitHub Pages:** https://yenesaktepe.github.io/Kite2.0/

### Install as a Mobile App (PWA)
- **iOS / iPadOS (Safari):** Tap **Share** → **Add to Home Screen**.
- **Android (Chrome):** Tap **Menu (⋮)** → **Install App** / **Add to Home Screen**.

### Run Locally
No build step or bundler is required:

```bash
git clone https://github.com/Yenesaktepe/Kite2.0.git
cd Kite2.0
npx serve .
```

---

## License

Personal project by [@Yenesaktepe](https://github.com/Yenesaktepe). Feel free to explore, fork, and adapt for your own language learning workflow.
