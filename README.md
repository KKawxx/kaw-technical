# KAW. Personal Portfolio

Personal portfolio and technical knowledge base for Network Engineering, Network Security and Infrastructure.

## Documentation map

| File | Purpose |
|---|---|
| `Master-Project-Brief.md` | Project goals, scope and stack |
| `Information-Architecture.md` | Navigation, page hierarchy and routes |
| `DESIGN_SYSTEM.md` | Single source of truth for visual design |
| `Design-Direction.md` | Art-direction overview |
| `Brand-Color-System.md` | Semantic color tokens |
| `Typography-Specification.md` | Typography roles and font evaluation |
| `Content-Schema-Specification.md` | JSON/MDX content contracts |
| `Technical-Schema-Implementation.md` | Technical implementation rules |
| `00-Master-Instructions.md` | Project-wide AI instructions |
| `01-Project-Setup.md` – `05-Testing-Deployment.md` | Phase-specific AI prompts |
| `docs/MDX-GUIDE.md` | MDX authoring and security |
| `docs/CONTENT-INTEGRATION.md` | Content routes and integration |
| `AGENTS.md` | Repository agent entry point and generated Next.js rules |

## AI workflow
1. Read `AGENTS.md` and `00-Master-Instructions.md`.
2. Read the project brief, Information Architecture and relevant technical specification.
3. For visual tasks, read `DESIGN_SYSTEM.md` first. Supporting design documents must agree with it.
4. Read the assigned phase prompt and inspect implementation before editing.
5. Preserve Next.js App Router, JSON/MDX, Zod, routing, query and validation architecture.
6. Run relevant checks and report exact results; never claim unverified success.

## Project decisions
- Art Direction: Professional Editorial × Neo-Brutalist Identity.
- Supporting influences: restrained Retro Japanese Technical Print × Swiss Technical Editorial.
- Visual source of truth: `DESIGN_SYSTEM.md`.
- Content model: JSON for structured data; MDX for long-form content.
- Typography: Display / Reading / Technical roles; font assets require glyph/performance verification.
- Gallery: intentionally deferred to a more expressive dedicated design phase.

This documentation describes project constraints; it is not a claim that deployment or unverified tasks have completed.
