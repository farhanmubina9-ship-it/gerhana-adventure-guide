# 🌙 PAI Adventure — Gerhana Adventure Guide

An open-source, offline-first interactive learning web app and Android APK (via Capacitor) teaching **Salat Gerhana** (solar & lunar eclipse prayer) for 8th-grade Islamic Religious Education (*Pendidikan Agama Islam / PAI*) students in Indonesia.

## Why This Project Exists

Teachers and students in Indonesia often lack freely licensed, interactive, and offline-capable Islamic educational software that can run cleanly on both low-end Android phones and desktop browsers. **PAI Adventure** provides a customizable, open-source template that educators and developers can run, adapt, and extend to other PAI topics without licensing barriers.

## Features

- **Structured Learning Modules** — Digestible cards covering definition (*Kusuf*/*Khusuf*), timing, evidence (*dalil*), and spiritual lessons.
- **Visual Prayer Guide** — Step-by-step *Tata Cara Salat Gerhana* with Arabic text, Indonesian translations, and movement illustrations.
- **Interactive Mini-Games** — Canvas-based adventure scenes (`MasjidGame` and `OptimizedScene1`) with audio feedback, dialogue choices, and points.
- **Quiz, Progress Tracking & Badges** — Self-paced completion tracking with achievement badges (*Pemula Sejati* to *Master PAI*).
- **Completion Certificate** — Downloadable and shareable certificate with customizable teacher details and signature pad.
- **Solar & Lunar Themes** — Light (*Solar*) and dark (*Lunar*) modes tailored to the eclipse theme.
- **Offline-First PWA & Android APK** — Service worker caching, web app manifest, and Capacitor 7 Android project with ready-to-use build scripts.

## Pedagogical Design

The learning flow and UI are aligned with two motivation frameworks:

- **Self-Determination Theory (SDT)** — Autonomy (self-paced module navigation), Competence (chunked steps, instant feedback, badges), and Relatedness (personal tone and community/family values).
- **Keller's ARCS Model** — Attention (visual variety & interactive scenes), Relevance (faith & daily-life connection), Confidence (step-by-step visual guidance), and Satisfaction (toast celebrations, badges, certificate).

See the full evaluation in [docs/analisis-sdt-arcs.md](./docs/analisis-sdt-arcs.md).

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons
- **Interactive & Animation:** HTML5 Canvas, Framer Motion, Three.js / React Three Fiber
- **Mobile & Offline:** Capacitor 7 (Android), Service Worker, Web App Manifest
- **Deployment:** Netlify (`netlify.toml`) & Android Debug/Release APK (`build-apk.ps1` / `build-apk.bat`)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- *(Optional, for Android APK)* JDK 17+ and Android Studio / Android SDK

### Run Locally

```bash
git clone https://github.com/farhanmubina9-ship-it/gerhana-adventure-guide.git
cd gerhana-adventure-guide
npm install --legacy-peer-deps
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

### Android APK Build

```bash
# Sync web build to Android and open Android Studio
npm run android:build

# Build debug APK on Windows
npm run android:apk:build       # PowerShell (build-apk.ps1)
npm run android:apk:build:bat   # Command Prompt (build-apk.bat)
```

For full instructions and troubleshooting, see [docs/BUILD_APK_GUIDE.md](./docs/BUILD_APK_GUIDE.md).

## Documentation

All project documentation is organized in [`docs/`](./docs/README.md):

- [docs/analisis-sdt-arcs.md](./docs/analisis-sdt-arcs.md) — SDT & ARCS motivational model and UI evaluation
- [docs/BUILD_APK_GUIDE.md](./docs/BUILD_APK_GUIDE.md) — Android APK build & offline testing guide
- [docs/OPTIMIZATION_SUMMARY.md](./docs/OPTIMIZATION_SUMMARY.md) — Scene 1 optimization summary
- [docs/SCENE1_OPTIMIZATION.md](./docs/SCENE1_OPTIMIZATION.md) — Technical documentation for Scene 1
- [docs/SCENE1_README.md](./docs/SCENE1_README.md) — Gameplay & learning objectives for Scene 1

## Project Structure

```text
gerhana-adventure-guide/
├── android/          # Capacitor Android project
├── docs/             # Guides, optimization notes, and SDT/ARCS evaluation
├── public/           # Manifest, icons, and offline service worker
├── src/
│   ├── assets/       # Illustrations and visual assets
│   ├── components/   # Reusable UI, quiz, prayer, badge, and game components
│   ├── hooks/        # Audio, canvas animation, toast, and mobile hooks
│   ├── lib/          # Progress tracking and utility helpers
│   └── pages/        # App routes (Index, Materi, Prayer, Quiz, Game, Progress, Certificate)
├── build-apk.bat     # Windows CMD APK build helper
├── build-apk.ps1     # Windows PowerShell APK build helper
├── capacitor.config.ts
└── netlify.toml
```

## Contributing

Contributions from educators, designers, and developers are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a Pull Request.

## License

This project is open source and available under the [MIT License](./LICENSE).
