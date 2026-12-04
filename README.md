# Murmur frontend

A calm, reading-first frontend for Murmur, built with React, TypeScript and Vite.

## Development

```sh
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to the API origin for the environment. `VITE_` variables are included in browser code and must not contain secrets.

## Available features

- Sign in with an email address or username, and session refresh through the existing authentication API.
- Chronological public feed and public post details.
- Create public posts.
- Attach JPEG, PNG or WebP images to posts using the documented chunked upload flow.
- Public post search.
- View and paginate the signed-in user's posts.
- Change password and manage sessions.
- Dark, light and system appearance preferences stored in this browser.

Registration, public profiles, replies, follows, reactions, reposts, bookmarks, notifications and profile editing are not available in the backend capability map. The UI does not simulate those features.

See [the integration map](docs/INTEGRATION_MAP.md), [architecture notes](docs/ARCHITECTURE.md), [design system](docs/DESIGN_SYSTEM.md) and [testing notes](docs/TESTING.md). The API reference named by the integration map is absent from this checkout, so contract claims in that map remain provisional until verified against the source document.

## Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` runs TypeScript project checks and builds the production bundle.
- `npm run lint` runs Oxlint.
- `npm run test:run` runs the existing Vitest suite.
