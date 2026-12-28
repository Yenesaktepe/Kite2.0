<p align="center">
  <img src="assets/kite-logo.png" alt="Kite 2.0 Logo" width="96" style="border-radius:22px">
</p>

<h1 align="center">Kite 2.0</h1>

<p align="center">
  <strong>An Apple-inspired personal English learning studio combining spaced-repetition vocabulary, thought clouds, context-linked sentences, multi-version essays, and a magnetic adventure learning path — synced in real time across all your devices.</strong>
</p>

<p align="center">
  <a href="https://kite-274224203396.europe-west3.run.app">
    <img src="https://img.shields.io/badge/Live%20App-Cloud%20Run-007aff?style=for-the-badge&logo=googlecloud&logoColor=white" alt="Live App (Cloud Run)">
  </a>
  <a href="https://yenesaktepe.github.io/Kite2.0/">
    <img src="https://img.shields.io/badge/GitHub%20Pages-Live-34c759?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">
  </a>
  <img src="https://img.shields.io/badge/Architecture-Single--File%20PWA-5856d6?style=for-the-badge" alt="Single-File PWA">
  <img src="https://img.shields.io/badge/Sync-Firebase%20%2B%20Firestore-ff9500?style=for-the-badge&logo=firebase&logoColor=white" alt="Firebase + Firestore">
</p>

---

## Overview

**Kite 2.0** is a zero-build, single-file Progressive Web App (`index.html`) crafted with an **iOS 26 Liquid Glass & macOS** design language. Rather than isolating vocabulary flashcards from real language production, Kite unifies **four interconnected learning workspaces**, **14 interactive study drills**, and a **magnetic chapter-by-chapter learning path** inside one fast, responsive interface.

---

## Screenshots

| Home Dashboard (Desktop) | iOS Mobile (Liquid Glass Pill Bar) |
| :---: | :---: |
| <img src="assets/home-desktop.png" alt="Kite Home Dashboard" width="540"> | <img src="assets/ios-mobile.png" alt="Kite iOS Mobile View" width="220"> |

| Magnetic Learning Path (Yolculuk) | Minimalist Folders |
| :---: | :---: |
| <img src="assets/journey-desktop.png" alt="Kite Magnetic Learning Path" width="440"> | <img src="assets/folders-desktop.png" alt="Kite Minimalist Folders" width="440"> |

| Study Plans & Quizzes (14 Modes) | Thought Cloud Mode |
| :---: | :---: |
| <img src="assets/study-desktop.png" alt="Kite Study Plans" width="440"> | <img src="assets/cloud-desktop.png" alt="Kite Thought Cloud Mode" width="440"> |

| Sentence Mode (Auto Word Linking) | Essay Mode (Side-by-Side Diff) |
| :---: | :---: |
| <img src="assets/sentence-desktop.png" alt="Kite Sentence Mode" width="440"> | <img src="assets/essay-desktop.png" alt="Kite Essay Mode" width="440"> |

---

## Core Features

### 1. Four Connected Learning Modes
Switch instantly between modes using the swipeable mode switcher on mobile or the bottom-left circular dock on desktop:

- **Words Mode (`Kelimeler`)**: Complete personal dictionary with translations, parts of speech, pronunciation (Web Speech TTS), synonyms & antonyms, example sentences, drag-and-drop / clipboard-paste images, starring, smart filtering, and SM-2 style spaced repetition.
- **Thought Cloud Mode (`Düşünce Bulutu`)**: Visual mind-mapping canvas where you place a core idea in the center and connect related thoughts, sub-branches, and saved vocabulary words around it.
- **Sentence Mode (`Cümleler`)**: Write unlimited practice sentences tagged with custom **Topics** and **Tenses**. Any vocabulary word from your dictionary used in a sentence is **automatically detected and linked** to that word's profile.
- **Essay Mode (`Denemeler`)**: Compose long-form essays and save iterative revisions (`v1`, `v2`, `v3`, …). Compare any two versions **side by side with inline diff highlighting** to track how your writing evolves.

### 2. Magnetic Learning Path (`Yolculuk`)
- **Full-Viewport Magnetic Snap-Scrolling**: Each folder and its sub-files occupy their own dedicated chapter stage (`scroll-snap-type: y mandatory`). Scrolling down snaps smoothly to the next chapter.
- **Winding Adventure Road**: Circular progress medallions for both main chapters and sub-files connected by dynamically drawn S-curve SVG trails.
- **Continue Where You Left Off**: Automatically remembers your last visited chapter or sub-file and surfaces a **"Buradan devam et"** shortcut card right next to your daily goal on Home.
- **Gesture Controls**: Tap to open words, long-press or right-click to edit, press-and-hold to drag-reorder sub-files, and tap `+` directly on the trail to add new sub-files.

### 3. 14 Interactive Study Plans & Quizzes
All quizzes open inline in the main right-hand workspace on desktop/tablet and as smooth bottom sheets on mobile:

| Category | Study Modes |
| :--- | :--- |
| **Word Drills (8)** | **Flashcards** (swipeable 3D cards), **Multiple-Choice Quiz**, **Writing**, **Listening**, **Matching Pairs**, **True / False**, **60-Second Speed Rush**, **Dictation** |
| **Sentence & Meaning (6)** | **Sentence Builder**, **Cloze / Fill-in-the-Blank**, **Sentence Translation**, **Sentence Listening**, **Synonyms & Antonyms**, **Guided Writing Tasks** |

- **Folder-Level Quiz Launcher**: Pick direction (`Mixed EN ↔ TR`, `EN → TR`, `TR → EN`), question count, and mode directly from any folder or sub-file.
- **Mistake Review & Quick Starring**: Tap any word in quiz feedback to open its full profile or star it with one tap; skip tough questions anytime with `Soruyu atla`.

### 4. Minimalist Folders, Sub-Files & 143 Custom Vector Icons
- **Clean Folder Cards**: Compact cards showing icon/cover, folder title, word count, and quick circular `+` (add word) and edit buttons.
- **143 Built-In SVG Icons + Custom Circular Covers**: Choose from 143 crisp vector icons across travel, nature, science, tech, food, sports, arts, finance, and everyday life, or upload custom circular cover images.
- **Batch Sub-File Assignment**: Assign existing folder words to sub-files via a searchable multi-select checklist (`Klasörden Seç`) or directly in the word form.

### 5. Analytics, Themes & Cloud Sync
- **Full-History Statistics**: Daily goal ring, streak tracker with ambient flame animation, best streak, folder mastery breakdown, and **7 Days / 30 Days / All Days** interactive activity heatmap & day-by-day log.
- **8 Curated Themes**: `Auto`, `Light`, `Dark`, `Midnight`, `Ocean`, `Sepia`, `Forest`, and `Sunset`.
- **Real-Time Multi-Device Sync**: Optional Google Sign-In powered by Firebase Auth & Firestore keeps your words, stats, clouds, sentences, and essays synced across phone, tablet, and desktop.
- **Full Import / Export (JSON & CSV)**: Back up or import complete datasets—including SRS progress, activity stats, folders, sub-files, synonyms/antonyms, thought clouds, sentences, and essays.
- **Floating Word Mini-Player**: Minimize any open word profile into a sleek frosted-glass mini-bar to keep it within one tap while browsing or writing.

---

## Tech Stack & Architecture

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Vanilla HTML5, CSS3 (Glassmorphism, CSS Scroll Snap, Custom Properties), ES6+ JavaScript |
| **Delivery** | Zero-build single-file PWA (`index.html`) + Web App Manifest (`manifest.json`) |
| **Authentication & Sync** | Firebase Auth (Google Sign-In) + Cloud Firestore (`kite-db`) |
| **Speech / Audio** | Browser Web Speech API (`speechSynthesis`) |
| **Hosting** | Google Cloud Run (Node.js static server) & GitHub Pages |

---

## Getting Started

### Use Online (Recommended)
Open either live deployment directly in any modern browser:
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
# Open index.html directly in your browser, or run a lightweight local server:
npx serve .
```

---

## Data Import & Export

Kite supports both **JSON** (full workspace backup) and **CSV** imports:
- **JSON**: Exports and restores `words`, `folders` (including icons, colors, covers, and sub-files), `activity` logs, `clouds`, `sentences`, `essays`, and `settings`.
- **CSV**: Automatically maps folder/category columns, parses synonyms & antonyms (splitting delimiters cleanly), preserves review statistics, and imports accompanying clouds, sentences, and essays when present.

---

## License

Personal project by [@Yenesaktepe](https://github.com/Yenesaktepe). Feel free to explore, fork, and adapt for your own language learning workflow.
