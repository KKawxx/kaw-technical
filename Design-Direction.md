# Design Direction
## KAW. Personal Portfolio — Version 1.0

**Approved direction:** Professional Editorial × Neo-Brutalist Identity  
**Supporting influences:** Retro Japanese Technical Print × Swiss Technical Editorial  
**Visual source of truth:** DESIGN_SYSTEM.md

## 1. Brand identity

**Wordmark:** KAW.

Brand character:
- Professional and credible
- Technical, precise, and evidence-led
- Editorial rather than corporate-template
- Distinctive without being noisy
- Confident, approachable, and readable

The site should feel like a carefully art-directed engineering journal and professional portfolio—not a generic cybersecurity landing page, product dashboard, or experimental art poster.

## 2. Art direction

Professional Editorial is the foundation: clear information hierarchy, considered typography, deliberate page rhythm, calm reading widths, factual content, and strong navigation.

Neo-Brutalism supplies selected identity cues: visible structural rules, hard borders, square or minimally rounded corners, occasional offset shadows, strong alignment, and assertive typographic hierarchy. These are accents, not a mandate to make every component rough or loud.

Retro Japanese Technical Print contributes disciplined editorial numbering, compact technical labels, print-inspired blocks, restrained halftone or grid textures, and selective composition. Swiss Technical Editorial contributes typographic order, asymmetrical balance, grid discipline, and generous whitespace.

## 3. Layout and components

- Use editorial compositions and varied page structures.
- Use Bento only when it improves grouping; do not make it the default layout.
- Prefer clear sections, dividers, strong titles, useful metadata, and selective panels.
- Cards are appropriate for comparable content items, not as the universal container.
- Give Knowledge articles a calm, reading-first measure and hierarchy.
- Use distinctive but predictable navigation and footer behavior.
- Maintain a clear responsive layout at all viewport sizes.

## 4. Color and typography

The Portfolio uses the Carbon Black / Deep Graphite / Warm Paper palette, with Signal Red as the signature accent and Industrial Blue as a technical accent. Muted Mustard and Dusty Magenta are rare supporting colors. Refer to Brand-Color-System.md for the allowed contrast pairings.

Typography has Display, Reading, and Technical roles. IBM Plex families are candidates, not a locked choice. The existing Geist setup remains provisional until Thai and Latin glyph behavior, readability, loading, and screenshots are checked.

## 5. Motion and imagery

- Keep motion purposeful, short, and nonessential to understanding.
- Respect prefers-reduced-motion.
- Use original diagrams, real project visuals approved for publication, and restrained print textures.
- Do not use copyrighted anime characters, logos, or artwork as decoration.
- Do not use generic stock cybersecurity imagery, glowing circuit backgrounds, excessive gradients, or glassmorphism.

## 6. Page intent

- **Home:** establish the professional identity and focus quickly; use one memorable typographic composition, then evidence and selected work.
- **About:** human, direct, and factual; prioritize biography, education, and experience.
- **Expertise:** explain capabilities through evidence and context, not unsupported proficiency meters.
- **Knowledge index:** technical archive that is easy to scan and filter.
- **Knowledge detail:** reading-first technical publication with strong code, table, and figure treatment.
- **Projects index/detail:** engineering case files; explain objective, role, implementation, verification, and results only where supported by facts.
- **Certifications:** structured and verifiable; distinguish certifications from training and courses.
- **Contact:** clear, minimal, and trustworthy; never invent contact methods.

## 7. Hard boundaries

- Professional credibility and accessibility outrank decoration.
- Preserve Next.js, TypeScript, JSON/MDX, Zod, loader/query, route, and security contracts.
- Do not change content schemas to satisfy a visual component.
- Do not invent personal or project facts.
- Do not add Gallery routes or features to this repository.
- DESIGN_SYSTEM.md overrides older visual descriptions when they conflict.
