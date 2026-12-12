# Phase 3 Prompt — Content Engine

Read `00-Master-Instructions.md`, `Content-Schema-Specification.md` and `Technical-Schema-Implementation.md`.

## Objective
Implement or verify server-side JSON/MDX processing, query APIs and validation. Do not implement the full visual UI.

## Requirements
1. Inspect current schemas, loaders and tests before coding.
2. Preserve the specified MDX frontmatter parser and approved RSC rendering approach compatible with installed Next.js.
3. Preserve JSON for structured content and MDX for long-form content.
4. Keep loaders and filesystem access server-only.
5. Enforce existing Draft/Published and visibility rules at loader/query/route-data boundaries.
6. Do not infer Project publication from lifecycle status or expose JSON collections without the approved policy.
7. Preserve Tag Registry, date-only storage and display formatting.
8. Validate IDs, slugs, fields, enums, tags, image paths, URLs and internal references as specified.
9. Preserve MDX security restrictions; only trusted repository-controlled MDX may be rendered.
10. Maintain validation commands and tests for parsing, loading, filtering, slug lookup, tags and validation.
11. Do not alter page design, tokens, routes or schemas as a side effect.

## Architecture boundary
The Design System governs presentation only. Never move content into components, import content files directly into UI, expose absolute paths or change content contracts for visual convenience.

## Verification / stop
Run tests, typecheck, lint, content validation and production build. Report exact results and unresolved policies. Wait for approval before UI implementation.
