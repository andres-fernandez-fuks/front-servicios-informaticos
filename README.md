# Admin

Vite + React + TypeScript template. The previous Create React App is in `legacy/` as reference and is not part of this app.

`npm run dev` opens the dashboard at `/admin/dashboard`. Add a page by appending it to `src/app/routes.tsx`. Copy `.env.example` to `.env` to point `VITE_API_URL` at the Flask API.

The API client lives in `src/api`. `ApiClient` owns request logic. `usersService` and `booksService` call that client for the versioned `/api/v1` resources. `healthService` calls `/healthz` and `/readyz`. List methods return the JSON array plus pagination metadata from `X-Pagination`. Failed responses throw `ApiError` with the RFC 9457 problem payload when the API sends one.

The Flask template currently allows CORS from `http://localhost:3000`. This Vite app runs on `http://localhost:5173`, so the backend origin list needs that value before the browser can call the API.

`npm install` enables the pre-commit hook. The hook formats and lints staged files, then runs the tests.

GitHub Actions runs lint, format check, test, and build on pushes and pull requests to `main`. The Node version is in `.nvmrc`. This project is MIT licensed.

```bash
npm install
npm run dev
```

| Script                 | What it does                           |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Start the Vite dev server              |
| `npm run build`        | Typecheck and build for production     |
| `npm run lint`         | Run Oxlint, including type-aware rules |
| `npm run format`       | Format files with Oxfmt                |
| `npm run format:check` | Check formatting without writing files |
| `npm run test`         | Run the shell and API client tests     |
| `npm run preview`      | Serve the production build             |
