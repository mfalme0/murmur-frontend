# Murmur design system

## Direction

Use a calm, reading-first visual language: dark surfaces, clear text hierarchy, restrained lime accents, thin borders and little motion. Content should remain the visual focus. Avoid engagement scores, urgency cues and decorative controls that do not work.

## Tokens

The source of truth is the `@theme` block in `src/index.css`.

| Purpose | Token |
|---|---|
| Page background | `--color-background` |
| Surface | `--color-surface` |
| Elevated surface | `--color-elevated` |
| Border | `--color-border` |
| Primary text | `--color-text-primary` |
| Supporting text | `--color-text-secondary` |
| Metadata | `--color-text-muted` |
| Accent | `--color-accent` |
| Accent surface | `--color-accent-muted` |
| Error | `--color-danger` |
| Success | `--color-success` |

Prefer tokens and existing shared classes over new raw colors. The base typeface is the system sans stack; monospace is reserved for technical details and timestamps.

## Components

Shared primitives are in `src/components/ui`: `Button`, `Input`, `Textarea`, `Card`, `Avatar` and `Badge`. Reuse them for consistent focus, disabled and loading states. Focus-visible styling and reduced-motion handling are global in `src/index.css`.

## Layout and responsive behaviour

`ApplicationShell` provides responsive navigation and the desktop side rail. Route content should use a readable max width, allow long words and post text to wrap, and avoid fixed widths that cause horizontal scrolling on mobile. Keep touch controls comfortably sized and ensure route content clears the mobile top bar.

## Content states

Every remote view should distinguish loading, error and empty states. Only display fields returned by the API. Hide unavailable social actions instead of rendering inactive lookalikes. Posts are plain untrusted text and must remain escaped by React.
