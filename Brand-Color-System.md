# Brand Color System
## KAW. Personal Portfolio — Version 1.0

## 1. Portfolio Palette — Confirmed

| Token | Hex | Intended Use |
|---|---|---|
| Primary Background | `#20272C` | Main page background |
| Secondary Background | `#293238` | Secondary sections and surfaces |
| Elevated Surface | `#343E44` | Cards and elevated elements |
| Primary Text | `#F0F1EF` | Main readable text |
| Secondary Text | `#A9B2B7` | Supporting text |
| Muted Text | `#7E8A90` | Low-emphasis metadata |
| Brand Accent | `#C4775A` | Signature accent |
| Accent Hover | `#D58A6B` | Hover / active interaction |
| Border | `#414B50` | Dividers and component borders |

## 2. Signature Accent

Terracotta is the signature accent of KAW.

Primary accent: `#C4775A`  
Hover accent: `#D58A6B`

Use for:
- Active navigation
- Links
- Hover states
- Section numbers
- Selected highlights
- Small decorative lines

Do not use the accent as a large background area by default. Maintain contrast and readability.

## 3. Token Naming

Use semantic tokens rather than scattering raw hex values throughout components. Suggested CSS variable names:

```css
:root {
  --color-bg-primary: #20272C;
  --color-bg-secondary: #293238;
  --color-surface-elevated: #343E44;
  --color-text-primary: #F0F1EF;
  --color-text-secondary: #A9B2B7;
  --color-text-muted: #7E8A90;
  --color-accent: #C4775A;
  --color-accent-hover: #D58A6B;
  --color-border: #414B50;
}
```

The implementation may map these variables into Tailwind theme tokens, but must preserve the agreed values.

## 4. Gallery Palette — Proposed, Not Locked

| Token | Hex |
|---|---|
| Background | `#FAF8F3` |
| Secondary Background | `#F0ECE4` |
| Surface | `#E6DED2` |
| Primary Text | `#38332F` |
| Secondary Text | `#81766B` |
| Accent | `#A45C43` |
| Border | `#DDD5CA` |

This palette is for the future Gallery project only. It is not the Portfolio palette and is not part of v1.0 implementation.

## 5. Color Usage Rules

- Preserve the dark Portfolio theme.
- Use text colors according to hierarchy.
- Ensure sufficient text/background contrast.
- Do not introduce additional brand colors without approval.
- Do not reinterpret the Gallery palette as a light mode for the Portfolio.
