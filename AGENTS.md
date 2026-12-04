<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

Use `npm run build:webpack` when checking the production build locally.

## NoUploadPDF

NoUploadPDF offers PDF tools that run in the browser. Files stay on the user's device.
Start each chat by reading the [requirements](docs/requirements.md), [decisions](docs/decisions.md), and [tasks](docs/tasks.md). Tick off completed tasks and update the relevant decision record when a decision changes.

## Project layout

- Pages live in `src/app`.
- The tool registry is in `src/lib/tools.ts`.

## Checks

- `npm run lint` checks for lint errors.
- `npm run typecheck` checks TypeScript types.
- `npm run build:webpack` checks the production build.

## Code style

Keep new code lines under about 120 characters.
