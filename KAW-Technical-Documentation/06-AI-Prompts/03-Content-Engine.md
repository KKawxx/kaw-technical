# Phase 3 Prompt — Content Engine

Read and follow the Master Instructions, Content Schema and Technical Schema.

## Objective

Implement the server-side JSON/MDX content processing system and validation pipeline. Do not implement the full visual UI.

## Requirements

1. Inspect existing schemas and tests before coding.
2. Implement MDX frontmatter parsing using `gray-matter`.
3. Implement server-side MDX rendering using the approved RSC approach with `next-mdx-remote`, verifying compatibility with the installed Next.js version.
4. Add `remark-gfm` where supported by the selected renderer.
5. Implement server-only content loaders for Profile, Experience, Education, Knowledge, Projects and Certifications.
6. Enforce Knowledge Draft/Published rules at the loader and route-data layers.
7. Do not infer Project publication from its lifecycle `status`. Stop and request the approved visibility rule if it has not been decided.
8. Do not assume all JSON collection records should be public. Request the agreed visibility policy before exposing them.
9. Implement Tag Registry validation.
10. Implement date utilities:
    - Storage: `YYYY-MM-DD`
    - Display: `DD/MM/YYYY`
    - Avoid timezone shifts for date-only values.
11. Implement content validation for IDs, slugs, fields, enums, tags, image paths, URLs and internal references where applicable.
12. Add `npm run validate-content`.
13. Keep filesystem access on the server and do not return absolute paths to client components.
14. Implement search/filter helpers over eligible public content.
15. Add tests for parsing, loading, publication filtering, slug lookup, tags and validation.

## Security

- MDX must come from trusted repository content.
- Draft content must not appear in production lists, search, sitemap or public routes.
- Do not include confidential information in preview content.
- Do not expose server-only metadata.

## Verification

Run tests, typecheck, lint, content validation and production build. Report any checks that cannot yet pass because content fixtures or publication policies are pending.

## Deliverable

A tested server-side Content Engine with clear APIs and validation commands.

## Stop Condition

Do not begin full UI implementation until the user approves the Content Engine.
