# Brand Color System
## KAW. Personal Portfolio — Approved Palette

**Scope:** Portfolio only  
**Source of truth:** DESIGN_SYSTEM.md

## 1. Palette

| Token | Hex | Intended use |
|---|---|---|
| Carbon Black | #111315 | Primary page background |
| Deep Graphite | #20252B | Secondary dark surfaces |
| Warm Paper | #D8D3C8 | Selective light editorial panels |
| Primary Text | #E5E0D6 | Main text on dark and selected accent surfaces |
| Secondary Text | #A6A49E | Supporting text on dark surfaces |
| Muted Text | #777B80 | Nonessential metadata only; verify size and contrast |
| Border Black | #050607 | Strong borders on Warm Paper |
| Light Border | #B8B1A5 | Dividers on Warm Paper |
| Signal Red | #A83238 | Signature accent, selected blocks and visual markers |
| Industrial Blue | #41677E | Technical accent, selected blocks and diagrams |
| Muted Mustard | #B18A3B | Rare numbering and metadata accent on dark surfaces |
| Dusty Magenta | #96566B | Rare decorative print accent |

## 2. Semantic tokens

Use semantic roles rather than raw color values in components. Suggested CSS variables:

~~~css
:root {
  --color-bg: #111315;
  --color-surface: #20252B;
  --color-paper: #D8D3C8;
  --color-text: #E5E0D6;
  --color-text-secondary: #A6A49E;
  --color-text-muted: #777B80;
  --color-border: #777B80;
  --color-border-on-paper: #B8B1A5;
  --color-border-strong: #050607;
  --color-accent: #A83238;
  --color-accent-technical: #41677E;
  --color-accent-secondary: #B18A3B;
  --color-accent-retro: #96566B;
}
~~~

The dark border token reuses the approved Muted Text value for non-text structural rules; do not reuse it for essential small text. Use Light Border and Border Black for the defined light-surface treatments. Verify final dividers in context.

## 3. Contrast constraints

The following WCAG contrast ratios are calculated from the approved hex values using the relative-luminance contrast formula.

| Foreground | Background | Ratio | Guidance |
|---|---|---:|---|
| Primary Text | Carbon Black | 14.16:1 | Passes AA/AAA for normal text |
| Secondary Text | Carbon Black | 7.47:1 | Passes AA/AAA for normal text |
| Muted Text | Carbon Black | 4.37:1 | Slightly below AA for normal text; nonessential or large text only |
| Primary Text | Deep Graphite | 11.73:1 | Passes AA/AAA for normal text |
| Secondary Text | Deep Graphite | 6.19:1 | Passes AA for normal text |
| Primary Text | Signal Red | 5.02:1 | Passes AA for normal text |
| Primary Text | Industrial Blue | 4.61:1 | Passes AA for normal text |
| Muted Mustard | Carbon Black | 5.82:1 | Passes AA for normal text |
| Muted Mustard | Deep Graphite | 4.83:1 | Passes AA for normal text |
| Signal Red | Carbon Black | 2.82:1 | Do not use as normal text |
| Industrial Blue | Carbon Black | 3.07:1 | Do not use as normal text |
| Dusty Magenta | Carbon Black | 3.41:1 | Do not use as normal text |
| Signal Red | Warm Paper | 4.43:1 | Below AA for normal text |
| Industrial Blue | Warm Paper | 4.06:1 | Below AA for normal text |
| Muted Mustard | Warm Paper | 2.14:1 | Do not use as text |
| Dusty Magenta | Warm Paper | 3.66:1 | Do not use as normal text |

Rules:
- Use Primary Text or Secondary Text for meaningful text on dark surfaces.
- Do not use Signal Red, Industrial Blue, or Dusty Magenta as small text on Carbon Black.
- Primary Text may be used on Signal Red or Industrial Blue blocks at the approved values.
- Do not put Muted Mustard text on Warm Paper.
- Muted Text is not suitable for essential small text on Carbon Black or Deep Graphite; use Secondary Text for required metadata.
- Re-check final rendered combinations, opacity, hover/focus states, and disabled states in the browser.
- Contrast is not guaranteed by a token name; it depends on the actual foreground/background pairing.

## 4. Usage proportions

- Carbon Black and Deep Graphite should dominate large surfaces.
- Warm Paper should be used selectively for editorial contrast.
- Signal Red is the primary brand accent but should remain controlled.
- Industrial Blue marks selected technical contexts.
- Muted Mustard and Dusty Magenta are rare supporting accents.
- Do not color every tag, content category, card, or section differently.
- Never use color as the only signal for a status or action.

## 5. Borders, shadows, and surfaces

- Use strong borders where they improve structure and editorial rhythm.
- Keep borders consistent within a component family.
- Use hard shadows only on selected hero panels, callouts, or signature elements.
- Do not assign a shadow to every card or control.
- Prefer solid surfaces and restrained texture over gradients, glows, or glass effects.

## 6. Gallery separation

The future Photography Gallery will define its own palette in its own repository. Do not implement its palette or theme in the Portfolio.


## 7. KAW v2 extension — Signal Journal × Retro Future

The v2 art direction adds a restrained orange accent without replacing the approved foundation palette.

| Token | Value | Intended use |
|---|---|---|
| Signal Orange | #E47B52 | Primary expressive accent, selected calls to action, identity markers |
| Soft Signal Orange | #F0A17B | Small accent text and indices on dark surfaces |
| Paper Ink | #17191B | Text and structural rules on Warm Paper |

Usage:
- Carbon Black and Deep Graphite remain dominant.
- Warm Paper remains a selective contrast surface.
- Signal Orange is an accent, not a default body-text color.
- Soft Signal Orange is intended for short metadata on dark surfaces; verify contrast at the rendered size.
- Paper Ink is reserved for text and rules on Warm Paper.
- Industrial Blue remains a secondary technical accent.
- Recheck contrast for every actual foreground/background pairing, including hover, focus, and disabled states.
