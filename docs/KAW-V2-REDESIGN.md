# KAW v2 Redesign

**Branch:** `feat/kaw-v2-redesign`  
**Direction:** Signal / Field Journal × Retro Future (A + B)  
**Scope:** all existing portfolio routes  
**Production:** unchanged; no deployment authorized

## Design thesis

KAW v2 should feel like an engineering field journal edited with the visual rhythm of a retro-future technical publication. The system combines Swiss editorial alignment, neo-brutalist structure, warm paper contrast, and restrained City Pop-era color energy without using copyrighted characters or generic cyberpunk effects.

## Visual system

- Carbon and graphite remain the main surfaces.
- Warm paper becomes a deliberate cover/diagram surface.
- Signal orange is introduced as the main expressive accent; industrial blue remains a secondary technical accent.
- Technical labels, folios, and section indices provide the print/editorial character.
- Strong display typography is reserved for identity and page titles; reading widths stay calm.
- Motion is limited to short hover transitions and respects reduced-motion preferences.

## Scope and architecture

- Preserve Next.js App Router, React, TypeScript, JSON/MDX, Zod, cached content queries, routes, search, filters, metadata, and MDX security restrictions.
- Redesign the shared shell and all existing route families through the shared visual layer.
- Do not add Gallery functionality to this repository.
- Keep the existing content and public facts unchanged.
- Do not deploy or merge to `main` without explicit owner approval.

## Milestones

1. **Foundation:** create this branch, add the v2 visual layer, and establish the shared editorial language.
2. **Page pass:** review Home, About, Expertise, Knowledge, Projects, Certifications, Contact, and detail routes at mobile/tablet/desktop.
3. **Content and accessibility QA:** confirm factual content, contrast, keyboard focus, reduced motion, mixed Thai/English typography, and no horizontal overflow.
4. **Blood experiment:** evaluate Blood CLI tools as optional read-only local content tooling; do not couple the website runtime to the experiment.
5. **Release review:** run typecheck, lint, tests, content validation, and production build; request approval before merge/deployment.

## Current implementation notes

The first implementation layer lives in `app/v2.css` and is imported after the existing CSS. This keeps the visual experiment reversible and leaves the established component and content contracts intact.
