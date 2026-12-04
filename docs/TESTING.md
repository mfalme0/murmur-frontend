# Testing

## Commands

- `npm run test:run` runs the Vitest suite in jsdom.
- `npm run typecheck` checks the TypeScript application project.
- `npm run lint` runs Oxlint.
- `npm run build` type-checks the app and produces the Vite production bundle.

## Current coverage

The current test suite covers relative, full and joined-date formatting in `src/utils/formatDate.test.ts`. It does not yet cover auth flows, API error parsing, feed/search/post screens, session settings, responsive navigation, accessibility, or end-to-end journeys. Do not treat the passing utility tests as proof of full frontend readiness.

When adding API tests, mock the service boundary and use the documented contract. Do not create mocked success flows in production components. The backend reference document is currently missing from the repository; see `INTEGRATION_MAP.md` before adding integrations.
