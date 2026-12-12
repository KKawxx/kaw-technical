# Phase 1 Prompt — Foundation Audit and Setup Readiness

Read 00-Master-Instructions.md, README.md, REQUIREMENTS.md, package.json, package-lock.json, .nvmrc, and the current application before changing anything.

## Context

The Next.js application already exists. This is not permission to initialize a second app, replace the existing app, or recreate established folders.

## Objective

Verify that the current foundation is reproducible and ready for continued feature work.

## Requirements

1. Inspect the current repository, git status, package manifest, lockfile, runtime requirements, and app structure.
2. Preserve Next.js App Router, TypeScript, Tailwind CSS, current source structure, and existing working implementation.
3. Confirm Node.js and npm versions against .nvmrc and REQUIREMENTS.md.
4. Confirm that every documented npm command exists in package.json.
5. Do not upgrade dependencies or scaffold new files without a concrete reason.
6. Verify installation with npm ci.
7. Verify development startup and the existing application routes.
8. Do not implement schemas, content loaders, or full UI pages as part of this foundation audit.

## Verification

Run and report exact results:
- npm ci
- npm run dev (startup verification; stop the server after checking)
- npm run typecheck
- npm run lint
- npm run test:run
- npm run content:validate
- npm run build

## Deliverable and stop condition

Provide a foundation audit, runtime/dependency summary, command results, and any blocking issues. Do not begin schema or content work until the owner approves the report.
