<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in node_modules/next/dist/docs/ (resolved from this file's directory; in monorepos the next package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by next dev — verify at node_modules/next/dist/server/lib/generate-agent-files.js. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during next dev or next build are part of the experimental.agentUpgrade workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# KAW. Repository Instructions

## Website agent

For content curation and owner-facing editorial behavior, follow [docs/KAW-WEBSITE-AGENT.md](docs/KAW-WEBSITE-AGENT.md). The agent owns content classification and proactive recommendations; the owner should not need to specify files or page destinations.

## Source of truth

- Read README.md and Master-Project-Brief.md before substantial work.
- Read Information-Architecture.md for routes and page hierarchy.
- Read DESIGN_SYSTEM.md for visual tasks.
- Read Content-Schema-Specification.md before data-contract changes.
- Read Technical-Schema-Implementation.md before loader, query, cache, validation, MDX, or security changes.
- Read the relevant numbered phase prompt.
- These specification files live at the repository root; guides under docs/ are explicitly path-prefixed.

## Project boundaries

- Preserve the existing Next.js App Router, TypeScript, JSON/MDX, Zod, loader/query, caching, route, test, and MDX security architecture.
- Do not create a parallel content/query system.
- The app currently uses cached-queries.ts over query-service.ts. content-queries.ts is another existing module with different responsibilities and tests; inspect consumers before changes.
- Knowledge publication uses status. Project publication uses visibility. Never conflate either with project lifecycle status.
- Profile and Certification JSON collections are approved public portfolio data when intentionally populated. Only enter records and fields meant for public viewing; keep private contact details and confidential information out. Optional contact fields render only when explicitly populated.
- The Photography Gallery is separate and must not be added to this project.

## Content safety

- Never invent personal facts, credentials, project details, results, contact links, or URLs.
- Do not expose employer/customer confidential information, secrets, private IPs, production configurations, or internal diagrams.
- Render only trusted repository-controlled MDX and preserve current restrictions.

## Engineering workflow

- Inspect current code and tests before editing.
- Keep changes scoped and update tests when behavior changes.
- Do not install or upgrade dependencies without a reason.
- Run npm run typecheck, npm run lint, npm run test:run, npm run content:validate, and npm run build as appropriate.
- For UI changes, verify actual browser rendering at mobile, tablet, and desktop sizes.
- Report exact command results; never claim a check passed without output.
- Routine factual content PRs may be merged without separate per-PR approval when they are directly supported by owner-provided/verified facts, remain low-risk and within scope, protect confidentiality, and all required checks pass. Ask first for new credentials/achievements, new personal/contact details, unsupported ownership or impact claims, material design-direction changes, deletion of meaningful content, or work beyond the request. After an authorized merge, allow the normal Vercel Git integration to deploy and verify the deployment is READY before claiming it is live.

## Windows workflow

When local multi-file changes are requested, prefer a single grouped PowerShell script. Write UTF-8 without BOM, use LiteralPath for bracketed paths, and do not overwrite PowerShell's built-in $HOME variable.
