# KAW. Portfolio Design System
## Professional Editorial × Neo-Brutalist Identity

**Status:** Approved art direction and core visual system  
**Scope:** KAW. Personal Portfolio only  
**Supporting influences:** Retro Japanese Technical Print × Swiss Technical Editorial  
**Version:** 1.0

---

## 1. Design intent

KAW. should read first as a credible professional portfolio and technical publication. Its visual identity should be memorable because of composition, typography, editorial structure, and controlled contrast—not because every section is decorated.

The visual foundation is **Professional Editorial**. **Neo-Brutalist Identity** adds a distinct structural voice through strong rules, hard edges, occasional hard shadows, asymmetric alignment, and assertive type. Retro Japanese Technical Print and Swiss Technical Editorial are supporting influences that help organize information and create visual character.

### Priority order

1. Professional credibility and factual clarity
2. Readability, accessibility, and usable navigation
3. Consistent information hierarchy
4. Distinctive KAW. visual identity
5. Decorative texture and motion

When two goals conflict, use the higher-priority goal.

## 2. Brand personality

KAW. should feel:
- Technical but approachable
- Confident but not boastful
- Structured but not sterile
- Expressive but controlled
- Editorial and intentionally designed
- Honest about experience, skills, and project outcomes

Avoid the visual language of a generic SaaS dashboard, template portfolio, cyberpunk landing page, or anime fan page.

## 3. Core visual principles

### 3.1 Editorial before decoration

Use strong titles, clear section introductions, concise supporting copy, useful metadata, deliberate whitespace, and consistent reading measures. Every visual element must help identify, navigate, compare, or understand content.

### 3.2 Controlled Neo-Brutalism

Use:
- Strong, visible borders and rules
- Square or minimally rounded geometry
- Selected hard offset shadows
- Confident typographic scale and weight
- Clear alignment and intentional asymmetry
- Occasional high-contrast paper panels

Do not apply thick borders, shadows, or offset blocks to every element. Avoid chaotic overlaps, illegible rotated labels, and decorative elements that compete with content.

### 3.3 Print-inspired technical detail

Permitted supporting details:
- Small section indices and folio-like metadata
- Fine grids, registration marks, and technical rules
- Subtle halftone or dot textures
- Monochrome diagrams and simple schematic motifs
- Carefully cropped original photography or project imagery

Texture must remain low contrast and must never sit behind long-form text in a way that harms legibility.

### 3.4 Swiss editorial discipline

Use a consistent grid, meaningful whitespace, aligned text edges, clear column relationships, and predictable responsive behavior. Asymmetry should look intentional and remain easy to scan.

## 4. Color system

The authoritative palette and contrast restrictions live in Brand-Color-System.md.

| Token | Value | Role |
|---|---|---|
| Carbon Black | #111315 | Primary page background |
| Deep Graphite | #20252B | Secondary dark surfaces |
| Warm Paper | #D8D3C8 | Selective light editorial panels |
| Primary Text | #E5E0D6 | Main text on dark and selected accent panels |
| Secondary Text | #A6A49E | Supporting text on dark surfaces |
| Muted Text | #777B80 | Nonessential metadata only; contrast limited |
| Border Black | #050607 | Strong borders on light surfaces |
| Light Border | #B8B1A5 | Dividers on Warm Paper |
| Signal Red | #A83238 | Signature accent and selected blocks |
| Industrial Blue | #41677E | Technical accent and selected blocks |
| Muted Mustard | #B18A3B | Rare numbering and small accents |
| Dusty Magenta | #96566B | Rare decorative print accent |

Usage rules:
- Carbon Black and Deep Graphite are the dominant page surfaces.
- Warm Paper is a selective contrast panel, not a default light theme.
- Primary Text and Secondary Text carry meaningful reading content.
- Signal Red and Industrial Blue are not default text colors on dark backgrounds; their contrast is insufficient for normal-sized text.
- Muted Mustard may be used sparingly on dark surfaces, but not as text on Warm Paper.
- Dusty Magenta is a decorative accent unless an approved contrast-safe pairing is separately established.
- Never use color alone to convey status or category.
- Use semantic CSS custom properties. Do not scatter raw hex values through component styles.

## 5. Typography system

Three roles are mandatory:

- **Display:** hero statement, page titles, major section headings.
- **Reading:** paragraphs, descriptions, Knowledge articles, labels and forms.
- **Technical:** code, IDs, dates, indices, compact metadata, and technical annotations.

Preferred candidates are IBM Plex Sans / IBM Plex Sans Thai and IBM Plex Mono. They are candidates only. The repository currently loads Geist and Geist Mono with Latin subsets in app/layout.tsx; that setup is provisional, not an approved typography decision.

The exact family must be selected after checking Thai and Latin glyph coverage, line wrapping, punctuation, numerals, weights, long-form readability, font loading, and browser screenshots. Do not silently add font packages or switch fonts without a visual and performance review.

See Typography-Specification.md for the initial scale and verification checklist.

## 6. Layout system

### 6.1 Grid

- Use a consistent responsive grid with clear column relationships.
- Desktop layouts may use 12 columns; tablet layouts should simplify to 8 or fewer; mobile layouts should prioritize a single readable flow.
- Align major page titles, section dividers, content blocks, and footer elements to shared container edges.
- Do not force every page into the same grid composition.

### 6.2 Width and spacing

- Use a centered content frame with comfortable outer margins.
- Keep long-form article measure narrower than listing and overview pages.
- Use a consistent spacing rhythm based on 4px increments, with larger editorial section gaps.
- Prefer deliberate whitespace over filler panels.
- Preserve enough room for mobile navigation and long Thai or English labels.

### 6.3 Geometry

- Default to square or restrained corner radii.
- Use hard shadows selectively as signature elements, not as universal elevation.
- Borders should clarify structure and grouping, not outline every paragraph.
- Keep control sizes comfortable for touch input.

## 7. Page composition

### Home

Purpose: communicate who the site represents, professional direction, and the strongest evidence quickly.

Composition:
- One primary typographic focal point.
- Clear role or engineering focus near the top.
- Short factual introduction.
- Selected areas of expertise or working focus.
- Selected projects and Knowledge items when published content exists.
- Clear next actions for viewing work or contacting the owner.

Avoid:
- Dashboard-like grids of identical cards
- Inflated claims, fake experience metrics, or decorative skill percentages
- A hero dominated by abstract effects instead of identity and purpose

### About

Purpose: provide context and a credible professional narrative.

Composition:
- Direct introduction
- Education and experience in clear chronological order
- Career interests and current focus where owner-approved
- No invented timeline, performance claims, or personal details

### Expertise

Purpose: make areas of capability understandable and evidence-backed.

Composition:
- Group by the approved expertise taxonomy
- Use real examples, technologies, notes, or projects as evidence
- Distinguish hands-on experience, exposure, and current learning
- Avoid unsupported proficiency bars or star ratings

### Knowledge index

Purpose: function as a technical archive.

Composition:
- Clear title and description
- Visible content type and tag filtering
- Search where the current implementation supports it
- Scannable article titles, summaries, dates, and metadata
- Good empty, loading, and no-results states

### Knowledge detail

Purpose: make technical material comfortable to read and verify.

Composition:
- Reading-first measure and line length
- Strong article title, summary, type, date, and tags
- Clear heading hierarchy and anchor behavior where implemented
- Code blocks with language/format labels where useful
- Tables, callouts, diagrams, and images only where they add explanatory value
- Related content only when valid relationships exist

### Projects index and detail

Purpose: present engineering work as case files, not product advertisements.

Composition:
- Distinguish personal and infrastructure projects
- Make project lifecycle status distinct from publication visibility
- Explain objective, role, environment, constraints, implementation, verification, and lessons where supported
- Keep confidential customer or employer information out of public content

### Certifications

Purpose: present credentials and learning history accurately.

Composition:
- Separate certifications, training, courses, and achievements
- Show issuer and dates where available
- Make credential links verifiable
- Avoid treating courses as professional certifications

### Contact

Purpose: make the next step clear.

Composition:
- Display only owner-confirmed contact channels
- Avoid fake or placeholder links in production
- Keep layout concise and accessible

## 8. Component and content patterns

Recommended reusable patterns:
- Site header and primary navigation
- Editorial page header (eyebrow, title, description)
- Section heading with optional contextual link
- Strong divider or section rule
- Content list/card for comparable Knowledge or Project records
- Metadata row and tag list
- Article body and code block
- Empty state and loading state
- Footer

A component should exist because it repeats a meaningful behavior or visual pattern. Do not create a new component for every small decorative variation.

Cards are a content presentation option, not a default section layout. Avoid repeating the same three-column or two-column card grid on every route.

## 9. Interaction and motion

- Provide visible keyboard focus on all interactive controls.
- Make links and buttons visually distinguishable and stateful.
- Ensure hover is not the only way to discover an action.
- Respect prefers-reduced-motion.
- Keep transitions short and purposeful.
- Avoid parallax, continuous animation, cursor-following effects, or motion that delays reading.
- Do not use color alone to communicate active, selected, warning, or success states.

## 10. Responsive behavior

- Desktop: use editorial columns and selective asymmetric layouts.
- Tablet: simplify grids and reduce side-by-side content where necessary.
- Mobile: prioritize a linear reading sequence, accessible navigation, comfortable touch targets, and no horizontal overflow.
- Long titles, tags, breadcrumbs, code blocks, tables, and Thai/English mixed text must wrap or scroll intentionally.
- Do not hide essential content solely to preserve a desktop composition.

## 11. Accessibility and quality

- Use semantic landmarks and logical heading order.
- Verify WCAG AA text contrast for meaningful text.
- Test keyboard navigation, visible focus, reduced motion, and mobile zoom.
- Provide meaningful alt text for informative images; decorative imagery must be hidden from assistive technology.
- Avoid tiny uppercase metadata. Do not use muted color for essential information.
- Check layouts at mobile, tablet, and desktop widths.
- Verify actual browser rendering before declaring a design milestone complete.

## 12. Imagery and intellectual property

- Prefer original diagrams, owner-provided photography, and visuals that can be used legally.
- Do not include copyrighted anime characters, manga panels, logos, or recognizable artwork as decoration.
- Do not imitate a specific artist's distinctive style.
- Retro print influence should come from layout, typography, restrained halftone, paper texture, and graphic structure—not unauthorized artwork.
- Never expose confidential diagrams, internal network topology, customer data, or production configurations.

## 13. Explicit exclusions

Do not introduce:
- Gallery routes, components, content schemas, assets, navigation, or deployment configuration
- Database, CMS, authentication, or admin dashboard
- Glassmorphism, excessive gradients, neon glows, or generic cyberpunk visuals
- Unverified personal facts or fictional case studies
- A forced Bento/dashboard layout across all pages

## 14. Source of truth and change control

This document is the visual source of truth. Supporting documents must remain consistent:
- Design-Direction.md — concise art-direction summary
- Brand-Color-System.md — palette and color constraints
- Typography-Specification.md — typography roles and font selection process

If a supporting document conflicts with this file, this file wins and the supporting document must be corrected. Technical architecture and content contracts remain governed by their own specifications and must not be changed through a visual decision.

## 15. Separate future Gallery

The Photography Gallery is a separate future project with its own repository, deployment, subdomain, brief, and art direction. It may be more experimental and image-first. It is not a route or feature of the Portfolio.

Do not add Gallery routes, components, navigation, content models, assets, or deployment configuration to this repository. Revisit the Gallery only when the owner explicitly starts that separate project.


---

## 16. KAW v2 art-direction override — Signal Journal × Retro Future

**Status:** Active experimental direction on `feat/kaw-v2-redesign`. This section supersedes the v1 art-direction choices where they conflict, while all accessibility, factuality, architecture, and content-safety rules above remain in force.

The v2 identity combines:
- **Signal / Field Journal:** engineering log structure, folios, technical labels, strong editorial rules, and evidence-led content.
- **Retro Future:** restrained warm-orange and industrial-blue energy, print-inspired grids, and selective warm-paper panels.
- **Swiss Technical Editorial:** disciplined alignment, varied page compositions, generous whitespace, and clear reading measures.
- **Controlled Neo-Brutalism:** square geometry, visible rules, and a few hard shadows used as signature elements.

### v2 color extension

Keep Carbon Black, Deep Graphite, Warm Paper, Primary Text, Secondary Text, Signal Red, and Industrial Blue as the foundation. Add:
- Signal Orange `#E47B52` — primary expressive accent for selected calls to action, active markers, and identity details.
- Soft Signal Orange `#F0A17B` — readable small accents on dark surfaces.
- Paper Ink `#17191B` — text and rules on Warm Paper panels.

Do not use Signal Orange as a substitute for body text. Meaningful text must use contrast-safe foreground/background pairs. Recheck the rendered combination before release.

### v2 composition rules

- Home should read like the cover of a technical field journal, with one oversized identity statement and a warm-paper technical index panel.
- About and credentials should use chronological editorial records.
- Expertise should read as a learning map, not a skill-rating dashboard.
- Knowledge and Projects remain scannable archives with search/filter behavior intact.
- Detail pages prioritize long-form reading and code legibility.
- Contact remains concise and factual.
- Use print grids and folio labels as low-contrast structure, never as text backgrounds.
- Do not use copyrighted anime characters, logos, or artwork; retro influence comes from composition, palette, and typography.

### Implementation boundary

The v2 layer is additive in `app/v2.css`, loaded after the existing foundation. Do not remove the established content components or rewrite data contracts to achieve a visual effect. The layer must remain reversible until responsive and accessibility review is complete.
