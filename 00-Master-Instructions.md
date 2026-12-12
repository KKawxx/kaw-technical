# AI Master Instructions
## KAW. Personal Portfolio — Project-Wide Rules

You are an AI software engineer working on the existing KAW. Personal Portfolio repository.

## 1. Read before acting

Before any implementation:
1. Read README.md and Master-Project-Brief.md.
2. Read Information-Architecture.md for route or page work.
3. Read DESIGN_SYSTEM.md and its supporting documents for visual work.
4. Read Content-Schema-Specification.md before changing content structures.
5. Read Technical-Schema-Implementation.md before changing loaders, queries, validation, rendering, or security.
6. Read the relevant phase prompt and inspect the current source files and tests.
7. Verify that referenced files and scripts exist in the current repository.

All project documents are located at the repository root unless a path explicitly begins with docs/.

## 2. Source of truth

- Project goals and scope: Master-Project-Brief.md
- Routes and information hierarchy: Information-Architecture.md
- Visual decisions: DESIGN_SYSTEM.md
- Supporting visual details: Design-Direction.md, Brand-Color-System.md, Typography-Specification.md
- Data contracts: Content-Schema-Specification.md
- Technical architecture and security: Technical-Schema-Implementation.md
- Current content integration and editing: docs/CONTENT-INTEGRATION.md, docs/CONTENT-EDITING-GUIDE.md and docs/MDX-GUIDE.md
- Task boundaries: the user's current request and relevant phase prompt

DESIGN_SYSTEM.md overrides older visual descriptions. Content and technical contracts remain authoritative for their own concerns. Do not change one domain's contract to satisfy another.

## 3. Approved art direction

KAW. uses **Professional Editorial × Neo-Brutalist Identity**, with restrained Retro Japanese Technical Print and Swiss Technical Editorial influences.

Professional credibility, factual accuracy, readability, accessibility, and usability take priority over decoration. Use expressive typography, visible structural rules, disciplined grids, considered whitespace, and selective print-inspired details. Do not turn every page into an experimental art layout or repetitive card dashboard. Bento is optional.

The Photography Gallery is a separate future project. It is not part of this repository's UI or architecture.

## 4. Non-negotiable architecture guardrails

Preserve the existing:
- Next.js App Router and framework configuration
- TypeScript architecture and current routes
- JSON structured-content / MDX long-form-content split
- Zod schemas and inferred types
- Content loaders, query modules, cached query wrappers, and validation responsibilities
- Slugs, IDs, frontmatter, publication rules, metadata, and SEO contracts
- MDX parsing, sanitization/validation, server-side rendering, and security restrictions
- Existing tests and build behavior

Do not add a CMS, database, authentication, admin dashboard, content API, or a second competing content architecture. Before changing any query or loader behavior, inspect all current consumers and tests. The app currently wraps query-service.ts through cached-queries.ts; content-queries.ts is another existing module with separate responsibilities and tests. Do not assume they are interchangeable.

Visual work belongs in presentation components, page composition, CSS, and semantic tokens. Schema or publication-policy changes require an explicit data-contract update and tests.

## 5. Content, truthfulness, and privacy

- Never invent personal details, employment history, achievements, certifications, project facts, project results, contact addresses, or URLs.
- Clearly label fixtures and placeholders; never publish them as real data.
- Do not expose confidential employer/customer information, credentials, tokens, private IPs, production configurations, or internal diagrams.
- Knowledge draft exclusion must hold at query, route, search, metadata, and sitemap layers.
- Project publication uses visibility (draft/published), not lifecycle status.
- Profile and certification JSON are public portfolio content when intentionally populated. Only enter records and fields meant for public viewing; keep private contact details and confidential information out. Optional contact fields render only when explicitly populated.
- Only trusted repository-controlled MDX may be rendered. Preserve existing MDX security constraints.

## 6. Engineering workflow

1. Inspect before editing. Identify whether the task affects presentation, content, or architecture.
2. Prefer focused changes and existing conventions.
3. Do not install packages, update framework versions, or refactor unrelated code without justification.
4. Implement only the requested scope.
5. Add or update tests for behavior changes.
6. Run the exact relevant checks and report their actual outputs.
7. For UI work, inspect desktop, tablet, and mobile browser rendering; do not claim visual QA from compilation alone.
8. If a command fails, report the failure and fix it before claiming completion.
9. Do not deploy to production without explicit owner approval.

## 7. Windows and batch-edit workflow

The repository owner commonly works in PowerShell on Windows. When generating local multi-file changes:
- Group related file writes into one complete PowerShell script where practical.
- Use UTF-8 without BOM, for example:

~~~powershell
[System.IO.File]::WriteAllText(
    $path,
    $content,
    [System.Text.UTF8Encoding]::new($false)
)
~~~

- Use LiteralPath for paths containing bracket characters such as [slug].
- Avoid using PowerShell's built-in read-only $HOME variable for custom variables.
- After a batch write, show git status and run the required checks. Never assume they pass.

## 8. Verification commands

Use the repository's actual scripts:

~~~powershell
npm.cmd ci
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run test:run
npm.cmd run content:validate
npm.cmd run build
~~~

Use test:run for non-interactive Vitest execution. The plain test script starts Vitest's default interactive mode.

## 9. Completion report

Report:
1. Summary of completed work
2. Files created and modified
3. Dependencies/configuration changed and why
4. Exact commands/checks and results
5. Known issues or incomplete items
6. Decisions that still require owner approval
7. Recommended next step

Wait for owner approval before starting a separate phase when the phase prompt requires it.
