# Phase 4 Prompt — UI Implementation

Read `00-Master-Instructions.md`, `Information-Architecture.md`, `DESIGN_SYSTEM.md`, supporting design documents and relevant source/components.

## Objective
Implement KAW. as a credible professional portfolio with a distinctive editorial identity: **Professional Editorial × Neo-Brutalist Identity**, supported by restrained Retro Japanese Technical Print and Swiss Technical Editorial influences. Preserve the existing application and content architecture.

## Prerequisites
Understand the Content Engine, routes and publication rules; inspect existing tokens/fonts/components/responsive behavior; review supplied references as inspiration, not instructions to copy. If a prerequisite is unresolved, explain it and avoid irreversible architecture changes.

## Visual requirements
1. `DESIGN_SYSTEM.md` is the single visual source of truth.
2. Professional credibility, readability, accessibility and usability take priority over decorative experimentation.
3. Use Carbon Black `#111315`, Deep Graphite `#20252B`, Warm Paper `#D8D3C8`, Signal Red `#A83238`, Industrial Blue `#41677E`, Muted Mustard `#B18A3B` and rare Dusty Magenta `#96566B` through semantic tokens.
4. Use Display / Reading / Technical typography roles. Verify Thai and Latin glyph coverage.
5. Build clear editorial hierarchy with deliberate spacing, grid alignment and selective asymmetry.
6. Use Neo-Brutalist rules, sharp geometry and selective hard shadows; do not border/shadow every component.
7. Use grain, halftone, duotone and geometric cutouts only when they reinforce content or hierarchy.
8. Bento is optional. Do not turn every section into a card or repeat generic equal-card grids.
9. Avoid generic portfolio/dashboard patterns, cybersecurity clichés, excessive neon, glow, gradients, glassmorphism and large bright color blocks.
10. Keep article pages reading-first; code, tables, prose and callouts remain clear.
11. Motion is restrained and respects reduced motion.
12. Maintain WCAG AA contrast, semantic HTML, logical headings, keyboard access, visible focus and mobile touch targets.
13. Treat desktop, tablet and mobile as intentional compositions.

## Page direction
- Home: professional editorial cover. Establish identity and role quickly with one memorable typographic/compositional focal point; follow with clear profile and selected work.
- About / Expertise: credible, direct and evidence-backed.
- Knowledge index: technical archive optimized for scanning and filtering.
- Knowledge detail: calm reading measure, strong hierarchy and legible code/tables.
- Projects index: engineering case files with scannable scope, role, stack and status.
- Project detail: technical clarity; only show sections supported by source content.
- Certifications / Courses: structured and easy to verify.
- Shared navigation/footer: restrained, consistent and predictable.
- Future Gallery: reserved for its own art-direction phase. It may be substantially more expressive; do not apply its future experimental style to the professional pages or introduce routes/content architecture in this phase.

## Architecture — do not change
Preserve Next.js App Router, routes, TypeScript architecture, JSON/MDX responsibilities, Zod schemas/types/validation, publication rules, loaders/query services, MDX rendering/security and SEO contracts. Use existing content APIs; do not import content files directly into UI. Do not add CMS/database/auth/admin/content APIs. Implement visuals in presentation components, CSS and tokens. Ask before any architecture change.

## Workflow / stop
Inspect first. Implement coherent page/component groups. Report changed files, decisions and preview/screenshot if available. Do not claim visual verification without inspecting rendered pages. Run relevant checks and wait for approval before deployment.
