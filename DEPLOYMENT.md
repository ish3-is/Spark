# Deployment — v1.0.0

The repository uses GitHub Actions to run lint, type checking, Vitest, Playwright and a production build, then deploys `dist/` with GitHub Pages.

Public URL: https://ish3-is.github.io/Spark/
Base path: `/Spark/`; navigation uses hash routes. Private field records and Wasl PDFs are excluded from source control. The development-only data middleware is absent from production.

To reproduce: Node.js 24, `npm ci`, `npm run build`, `npm run preview`.
The offline cache stores static assets only; IndexedDB remains the record store. New service workers activate after old tabs close.

See the repository Actions tab for the exact deployment status. The final local release evidence records live-browser validation.
