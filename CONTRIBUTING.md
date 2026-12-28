# Contributing to PAI Adventure (Gerhana Adventure Guide)

Thank you for your interest in improving **PAI Adventure**! Contributions from developers, designers, and educators are welcome.

## Ways to Contribute

- **Educational content**: Improve accuracy, clarity, or references for Salat Gerhana materials, quizzes, and prayer steps.
- **Interactive scenes & games**: Enhance existing scenes (`MasjidGame`, `OptimizedScene1`) or propose new adventure stages.
- **Accessibility & mobile UX**: Improve touch controls, responsive layouts, contrast, and screen reader labels.
- **Offline & Android build**: Test and refine the PWA service worker and Capacitor Android APK build scripts.
- **Documentation & translation**: Improve docs in `docs/` or translate UI strings for broader audiences.

## Development Workflow

1. Fork the repository and create a branch from `main`:
   ```bash
   git checkout -b feat/your-change
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Run the development server and verify your changes:
   ```bash
   npm run dev
   ```
4. Build for production to ensure there are no bundler errors:
   ```bash
   npm run build
   ```
5. Open a Pull Request describing what changed, why, and how you tested it.

## Guidelines

- Keep commits clear and focused on a single topic.
- Do not commit `.env.local`, keystores, credentials, or build artifacts.
- Respect Islamic educational accuracy when modifying religious texts, Arabic prayers, or rulings.
- Follow existing TypeScript, React, and Tailwind CSS conventions used in `src/`.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
