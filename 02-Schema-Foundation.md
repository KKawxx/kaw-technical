# Phase 2 Prompt — Schema Foundation

Read `00-Master-Instructions.md`, `Content-Schema-Specification.md` and `Technical-Schema-Implementation.md`.

## Objective
Implement or verify Zod schemas and inferred TypeScript types. Do not build UI or the full Content Engine.

## Requirements
1. Inspect project, schemas and tests first.
2. Install Zod only if absent and required.
3. Implement shared, profile, experience, education, career-interest, Knowledge, Project and certification-related schemas as specified.
4. Preserve the Knowledge discriminated union and Draft/Published validation distinction.
5. Validate real `YYYY-MM-DD` dates; store date-only strings and format separately.
6. Infer types with `z.infer`; do not duplicate types manually.
7. Add valid/invalid schema tests; use clearly labeled fixtures only.
8. Do not change visual design, routes or UI in this phase.

## Architecture guardrails
Schema fields, enums, relationships and publication rules are data contracts. Do not change them to simplify UI or satisfy visual styling. Do not infer Project publication from lifecycle status or expose JSON collections without the approved visibility policy.

## Verification / stop
Run schema tests, TypeScript and lint. Report coverage and ambiguities. Wait for approval before Content Engine.
