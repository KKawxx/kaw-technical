# Phase 4 Prompt — UI Implementation

Read and follow the Master Instructions and all Information Architecture and Design System documents.

## Objective

Implement the Portfolio interface using the approved structure and content APIs.

## Prerequisites

Before implementation:
- Content Engine is approved.
- Publication visibility rules are resolved.
- Typography family and scale are approved, or the user has explicitly authorized a provisional option.
- Any supplied mockups/reference images have been reviewed.

If a prerequisite is missing, identify it and ask before making irreversible design decisions.

## Requirements

1. Implement the agreed navigation:
   - Home
   - About
   - Expertise
   - Knowledge
   - Projects
   - Certifications
   - Contact
2. Preserve the dark Portfolio theme.
3. Use the exact approved color tokens from `Brand-Color-System.md`.
4. Use a Dark Tech Editorial visual language, structured grid/editorial layout, minimal component shapes and subtle animation.
5. Avoid excessive neon, glow effects and generic cybersecurity clichés.
6. Build reusable layout, navigation and UI components.
7. Implement pages in small reviewable steps, starting with Home.
8. Use Content Loader APIs rather than importing content files directly into UI components.
9. Render only content eligible for public display.
10. Implement Knowledge index, article detail, content-type filtering, tags and search.
11. Implement Projects index and detail pages according to the approved visibility rules.
12. Implement About, Expertise, Certifications and Contact.
13. Use the date display format `DD/MM/YYYY`.
14. Ensure responsive behavior for desktop, tablet and mobile.
15. Include accessible semantic HTML, keyboard focus states and appropriate contrast.
16. Do not invent personal facts, credentials, project details or contact URLs.
17. Use clearly marked placeholders only where needed for layout review.

## Workflow

Implement one page or coherent component group at a time. After each meaningful milestone:
- summarize the implementation,
- list changed files,
- provide screenshots or a local preview when available,
- identify deviations or decisions needed,
- wait for approval before expanding scope.

## Deliverable

A responsive Portfolio UI matching the approved IA and Design System, connected to the Content Engine.

## Stop Condition

Do not proceed to final deployment until the user approves the UI and content population.
