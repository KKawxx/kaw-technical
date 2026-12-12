<!-- BEGIN: KAW-project-agent-rules -->

# KAW. Repository Agent Rules

Before changing files, read `00-Master-Instructions.md`, `Master-Project-Brief.md`, the relevant technical specification and phase prompt. For every visual/UI task, read `DESIGN_SYSTEM.md`.

## Visual source of truth
Approved direction: **Professional Editorial × Neo-Brutalist Identity**, with restrained Retro Japanese Technical Print and Swiss Technical Editorial influences. Professional credibility, factual accuracy, readability and usability take priority over decoration. `DESIGN_SYSTEM.md` is the single source of truth for palette, typography, layout, components, motion, responsive behavior and accessibility. The future Gallery may be more expressive and experimental in its own phase; do not impose that direction on professional pages.

## Architecture protection
Preserve existing Next.js App Router, TypeScript, JSON/MDX content responsibilities, Zod schemas/types/validation, content loaders/query services, MDX rendering/security, routes, slugs and publication behavior. Visual work belongs in presentation components, CSS and semantic tokens. Do not add CMS, database, authentication or admin dashboard.

Do not invent personal facts or expose confidential employer/customer information, credentials, private IPs or production configurations. Inspect before editing, run relevant checks and report only verified results.

<!-- END: KAW-project-agent-rules -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by the project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
