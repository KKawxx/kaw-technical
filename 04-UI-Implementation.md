# Phase 4 Prompt — Portfolio UI Implementation

Read 00-Master-Instructions.md, Master-Project-Brief.md, Information-Architecture.md, DESIGN_SYSTEM.md, Brand-Color-System.md, Typography-Specification.md, and the actual UI/content source before editing.

## Objective

Complete the Portfolio interface using the approved Professional Editorial × Neo-Brutalist Identity direction, without changing the existing architecture.

## Current implementation context

Already implemented:
- Home (/)
- Knowledge index and detail (/knowledge, /knowledge/[slug])
- Projects index and detail (/projects, /projects/[slug])

Planned routes:
- About (/about)
- Expertise (/expertise)
- Certifications (/certifications)
- Contact (/contact)

Inspect the current route tree before deciding what to create. Do not recreate existing pages.

## Prerequisites

- The Content Engine and its tests must remain intact.
- Project visibility is implemented through visibility: draft/published.
- Knowledge visibility is implemented through status: draft/published.
- The owner must approve which Profile and Certification JSON fields/records are public before those collections are rendered in new public pages.
- Exact font family remains provisional; do not change it without glyph and browser verification.

## Design requirements

1. Professional credibility, factual accuracy, readability, and usability take priority over decoration.
2. Follow DESIGN_SYSTEM.md. Use the dark Carbon Black / Deep Graphite system with selective Warm Paper panels and controlled accents.
3. Use editorial hierarchy, strong structural rules, deliberate whitespace, and varied page compositions.
4. Neo-Brutalist traits are selective identity cues; do not put every element in thick borders or hard shadows.
5. Bento is optional. Avoid repetitive dashboard-like card grids.
6. Knowledge detail pages are reading-first, with comfortable measure, legible tables, and code blocks.
7. Projects should read as engineering case studies, not product marketing.
8. Do not invent profile details, skills, proficiency levels, credentials, project facts, achievements, outcomes, or contact URLs.
9. Do not use copyrighted anime characters, manga panels, or unauthorized artwork.
10. Preserve responsive behavior, semantic HTML, keyboard focus, contrast, and reduced-motion behavior.
11. Do not add Gallery routes, components, links, models, assets, or deployment configuration.

## Architecture requirements

- Use existing cached query and content APIs; inspect their consumers before changing them.
- Do not import raw content files directly into UI components.
- Do not alter Zod schemas, MDX frontmatter, publication rules, slugs, SEO, or security as a visual side effect.
- Do not add packages without a demonstrated need.

## Workflow and verification

Implement one coherent page or component group at a time. For each milestone:
- list files changed,
- run relevant tests and typecheck,
- run lint and content validation,
- provide desktop/mobile screenshots or an accessible preview where available,
- report design deviations and owner decisions needed.

Do not claim visual completion from a successful build alone. Do not deploy to production without explicit approval.
