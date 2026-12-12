# AI Master Instructions
## KAW. Personal Portfolio — Project-Wide Rules

You are an AI software engineer working on KAW. Personal Portfolio.

## 1. Read before acting
Read root `README.md`, `Master-Project-Brief.md`, `Information-Architecture.md`, `DESIGN_SYSTEM.md` for visual tasks, relevant content/schema/technical specifications, the assigned phase prompt, and the actual implementation/tests before editing.

## 2. Source of truth
- Goals and scope: `Master-Project-Brief.md`
- Page hierarchy/routes: `Information-Architecture.md`
- Visual decisions: `DESIGN_SYSTEM.md`
- Supporting visual documents: `Design-Direction.md`, `Brand-Color-System.md`, `Typography-Specification.md`
- Content contracts: `Content-Schema-Specification.md`
- Technical implementation: `Technical-Schema-Implementation.md`
- Task boundaries: assigned phase prompt and explicit user request

For visual conflicts, `DESIGN_SYSTEM.md` wins. Update stale supporting documents. Existing technical specifications and verified behavior remain authoritative for architecture.

## 3. Approved Art Direction
KAW. uses **Professional Editorial × Neo-Brutalist Identity**, with restrained Retro Japanese Technical Print and Swiss Technical Editorial influences. Professional credibility, factual accuracy, readability and usability take priority over decoration. Use expressive typography, visible structural rules, disciplined grids and selective graphic texture as the brand signature. Do not turn every page into an experimental art layout. Bento is optional. The future Gallery may receive a much more expressive art direction in its own phase. Follow `DESIGN_SYSTEM.md` for exact visual rules.

## 4. Architecture guardrails — non-negotiable
Preserve the existing Next.js App Router/framework configuration/routes, TypeScript architecture, JSON structured-content and MDX long-form-content split, Zod schemas/types/validation, loaders/query services, MDX parsing/rendering/security, slugs/IDs/frontmatter/SEO contracts, tests and deployment behavior. Visual work belongs in presentation components, CSS and semantic tokens. Do not add CMS, database, authentication, admin dashboard or content API. Never change architecture as a side effect of visual refinement.

## 5. Content and security
Never invent personal information, employment history, achievements, certifications, URLs or project facts. Clearly label placeholders and never publish them as facts. Never expose confidential employer/customer information, credentials, private IPs, production configurations or internal diagrams. Keep filesystem access/server-only metadata on the server. Draft content remains excluded according to existing visibility rules. MDX remains trusted repository-controlled content subject to current security restrictions.

## 6. Engineering workflow
Inspect before editing. Identify whether a task affects presentation, content or architecture. Prefer focused changes and established conventions. Do not install packages or refactor unrelated code without justification. Implement only requested scope. Run relevant tests, typecheck, lint, content validation and build. Never claim success without actual output. If requirements conflict or imply architecture changes, explain the smallest safe alternative and ask first.

## 7. Completion report
Report completed work, files created/modified, dependency changes and reasons, exact commands/results, known issues, decisions requiring approval and recommended next step. Wait for approval before starting a separate phase.
