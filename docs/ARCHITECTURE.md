# Frontend architecture

## Current stack

- React 19, TypeScript 7 and Vite 8.
- React Router 6 for page routing.
- TanStack Query 5 for remote data and caching.
- Zustand for authentication and device/session state.
- Tailwind CSS 4 with CSS custom properties in `src/index.css`.
- Vitest and Testing Library are configured.

## Application layers

- `src/app/App.tsx` composes the router, query client, authentication provider and route guards.
- `src/components/layout` owns the shared application shell and navigation.
- `src/features` contains route-level UI. Feature screens call service abstractions, not `fetch` directly.
- `src/services/api/api-client.ts` centralizes URLs, headers, token refresh, timeouts and error parsing.
- `src/services/auth` owns authentication state and actions.
- `src/types/api.ts` contains the client-side API contract types.
- `src/components/ui` provides shared controls; `src/utils` contains reusable formatting helpers.

## Backend contract status

`docs/INTEGRATION_MAP.md` is the only integration reference in this checkout. It refers to `frontend-api-reference.md`, but that source document is not present here. Treat its endpoint and schema claims as provisional until the source contract is restored and checked. The central client and API types are implementation evidence, not independent proof that the backend contract matches.

Known unsupported features should remain unavailable in the interface. In particular, the integration map reports no registration, notification, bookmark, reaction, repost, follow, or profile endpoints. Do not render sample content as real account data or show a successful result for an action without a service call.

## Data flow

Remote reads and writes use the central `api` object. TanStack Query owns route-level request state and caching. Authentication is managed by the existing auth store and attached by the API client. User-generated text is rendered as React text; do not use raw HTML rendering for post bodies.

## Configuration

`VITE_API_BASE_URL` configures the API origin. Values prefixed with `VITE_` are public browser configuration and must never contain secrets. `.env.example` is the configuration reference for local development.
