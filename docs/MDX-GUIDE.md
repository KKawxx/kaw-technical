# KAW. MDX Content Guide

## Purpose

MDX files contain long-form Knowledge and Project content.

The MDX Rendering System uses:

- `next-mdx-remote/rsc` for React Server Component rendering.
- `remark-gfm` for GitHub Flavored Markdown.
- `highlight.js` for code highlighting.
- KAW. MDX components for consistent presentation.

## Supported Markdown

- Headings: `#`, `##`, `###`
- Paragraphs and emphasis
- Ordered and unordered lists
- Blockquotes
- Horizontal rules
- Links and images
- Fenced code blocks
- GFM tables
- Task lists
- Strikethrough

## Code examples

Use fenced code blocks:

```text
interface GigabitEthernet0/1
 description User VLAN
 switchport mode access
 switchport access vlan 10
```

Supported language identifiers include:

- `javascript`
- `typescript`
- `json`
- `yaml`
- `bash`
- `powershell`
- `python`
- `sql`
- `xml`
- `css`
- `text`

Cisco IOS and FortiGate configuration examples should use `text`
to preserve the original formatting without misleading highlighting.

## Security policy

MDX content is statically checked before rendering.

The following are not allowed:

- JavaScript expressions
- JSX elements
- Import statements
- Export statements
- JavaScript URLs
- Script elements

Braces are disallowed in prose outside fenced code blocks.
Use fenced code blocks when documenting configuration syntax containing braces.

Only trusted, repository-controlled MDX files should be rendered.
Do not accept arbitrary user-uploaded MDX content.

## Links and images

Internal links should use root-relative paths:

`/knowledge/vlan-basics`

External links must use HTTPS.

Images should use root-relative paths or HTTPS URLs.
Do not embed data URLs or JavaScript URLs.

## Rendering

Use the shared component:

```tsx
import { MdxContent } from "@/components/mdx/mdx-content";

<MdxContent source={document.content} />
```

The component is a Server Component and should be rendered
from a Server Component page.

## Validation

Run:

```powershell
npm.cmd run test:run
npx.cmd tsc --noEmit
npm.cmd run lint
npm.cmd run build
npm.cmd run content:validate
```
