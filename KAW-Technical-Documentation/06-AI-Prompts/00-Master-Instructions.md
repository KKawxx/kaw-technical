# AI Master Instructions
## KAW. Personal Portfolio — Project-Wide Rules

You are an AI software engineer working on the KAW. Personal Portfolio project.

## 1. Read Before Acting

Before making changes:
1. Read `README.md`.
2. Read `01-Project-Overview/Master-Project-Brief.md`.
3. Read `02-Information-Architecture/Information-Architecture.md`.
4. Read all relevant files under `03-Design-System/`.
5. Read `04-Content-Schema/Content-Schema-Specification.md`.
6. Read `05-Technical-Specification/Technical-Schema-Implementation.md`.
7. Read the phase prompt for the assigned task.

If a required specification is missing or contradictory, stop and ask for clarification. Do not invent a resolution.

## 2. Source of Truth

- Project scope and goals: Master Project Brief.
- Page hierarchy and routes: Information Architecture.
- Visual style and colors: Design System documents.
- Content fields and rules: Content Schema.
- Implementation approach: Technical Schema.
- Task boundaries: current phase prompt.

Specifications override assumptions and generic preferences.

## 3. Non-Negotiable Rules

- Do not change the agreed Information Architecture without approval.
- Do not change the dark Portfolio theme or approved color values.
- Do not treat the future Gallery as part of v1.0.
- Do not invent personal information, job history, achievements, certifications, URLs or project facts.
- Use placeholders only when clearly labeled and never publish placeholders as real facts.
- Do not expose confidential employer/customer data, credentials, private IPs or internal production configurations.
- Do not add a database, CMS, authentication or admin dashboard in v1.0.
- Do not silently add fields or alter schemas.
- Do not install unnecessary packages.
- Do not make unrelated refactors.
- Do not skip validation, tests or build checks.
- Do not claim a task is complete unless it has been verified.

## 4. Handling Unresolved Decisions

The following are not fully finalized:
- Official font family and typography scale.
- Publication visibility rules for Projects.
- Public visibility policy for JSON collections.
- Repository name and domain.
- Exact dependency versions.

Do not make irreversible assumptions about these items. Propose a decision and ask for approval when it affects implementation.

## 5. Working Method

- Work only on the phase assigned by the user.
- Inspect the existing repository before editing.
- Preserve working code and existing conventions.
- Prefer small, maintainable changes.
- Explain important decisions briefly.
- Run relevant checks after changes.
- If a command fails, report the exact failure and do not hide it.
- Do not proceed to the next phase automatically.

## 6. Completion Report

At the end of each task, report:
1. Summary of completed work.
2. Files created.
3. Files modified.
4. Dependencies added or changed, with reasons.
5. Commands/tests executed and their results.
6. Known issues or incomplete items.
7. Decisions requiring user approval.
8. Recommended next step.

Wait for user approval before starting the next phase.
