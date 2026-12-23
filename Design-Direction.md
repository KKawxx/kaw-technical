# Design Direction
## KAW. Personal Portfolio — Version 2.0

**Active experimental direction:** Signal / Field Journal × Retro Future  
**Supporting influences:** Swiss Technical Editorial × Controlled Neo-Brutalism  
**Visual source of truth:** DESIGN_SYSTEM.md, section 16 (KAW v2 override)

## Brand identity

**Wordmark:** KAW.

KAW v2 should feel like an independent engineering field journal with the visual energy of a retro-future technical publication. It should be precise, curious, personal, and evidence-led—not a generic SaaS dashboard, cybersecurity landing page, or anime fan page.

## Art direction

- **Signal / Field Journal:** technical folios, section indices, concise metadata, structured rules, and clear project records.
- **Retro Future:** warm signal-orange accents, industrial-blue details, warm-paper contrast, print grids, and restrained graphic energy.
- **Swiss Technical Editorial:** disciplined typography, strong alignment, varied page composition, and generous whitespace.
- **Controlled Neo-Brutalism:** hard edges, visible rules, and selective offset shadows.

## Color

Carbon Black and Deep Graphite remain the dominant surfaces. Warm Paper is reserved for selected editorial panels. Signal Orange (#E47B52) is the expressive accent; Soft Signal Orange (#F0A17B) is used for small accents on dark surfaces. Industrial Blue remains a secondary technical accent. Meaningful text must use verified contrast-safe pairings.

## Typography

Keep the existing Display, Reading, and Technical roles. The current Geist setup remains provisional until Thai and Latin glyph coverage, mixed-language line wrapping, readability, and browser rendering are verified. Do not add a font dependency as part of the first visual pass.

## Page intent

- **Home:** a field-journal cover with a memorable typographic identity and an indexed technical-focus panel.
- **About:** a factual personal and professional record with clear chronology.
- **Expertise:** a learning map that distinguishes interests and active study from verified hands-on experience.
- **Knowledge:** a searchable technical archive.
- **Projects:** engineering case files with factual scope and evidence.
- **Certifications:** a verifiable record that distinguishes credentials, training, courses, and achievements.
- **Contact:** a concise, trustworthy next step.
- **Detail routes:** reading-first layouts with comfortable code and table handling.

## Motion and imagery

Motion is short, purposeful, and nonessential. Respect `prefers-reduced-motion`. Use original diagrams, owner-approved project visuals, and restrained print textures. Do not use copyrighted characters, manga panels, logos, or recognizable artwork as decoration.

## Architecture and boundaries

Preserve Next.js App Router, React, TypeScript, JSON/MDX, Zod, cached content queries, route behavior, search, filters, metadata, and MDX security restrictions. Do not add Gallery features to this repository. Do not invent facts, metrics, credentials, project outcomes, or contact details. Do not merge or deploy without explicit owner approval.
