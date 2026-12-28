# Admin

Vite + React + TypeScript template. The previous Create React App is in `legacy/` as reference and is not part of this app.

`npm run dev` opens the dashboard at `/admin/dashboard`. Add a page by appending it to `src/app/routes.tsx`. Copy `.env.example` to `.env` when the API client is added.

`npm install` enables the pre-commit hook. The hook lints staged JavaScript and TypeScript files, then runs the tests.

GitHub Actions runs lint, test, and build on pushes and pull requests to `main`. The Node version is in `.nvmrc`.

```bash
npm install
npm run dev
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Typecheck and build for production |
| `npm run lint` | Run Oxlint |
| `npm run test` | Run the shell test |
| `npm run preview` | Serve the production build |
