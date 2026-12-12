# Phase 5 Prompt — Testing and Deployment

Read and follow the Master Instructions and all project specifications.

## Objective

Prepare the approved Portfolio for production and deploy it through GitHub and Vercel.

## Requirements

1. Inspect the project and identify existing test/build scripts.
2. Run TypeScript checks.
3. Run lint.
4. Run unit and integration tests.
5. Run content validation.
6. Run a production build.
7. Verify all agreed routes.
8. Verify Knowledge draft content is excluded from public routes, lists, search and sitemap.
9. Verify Project and JSON collection visibility against the owner-approved policy.
10. Check responsive layouts on desktop, tablet and mobile.
11. Check accessibility basics:
    - semantic structure
    - keyboard navigation
    - visible focus
    - image alternative text
    - color contrast
12. Check SEO metadata, sitemap, robots behavior and canonical URLs where applicable.
13. Check that no secrets, private IPs, credentials or confidential company/customer details are present.
14. Review environment variables. Never commit secrets.
15. Prepare GitHub/Vercel configuration using current supported deployment practices.
16. Do not deploy to a public production domain without explicit user approval.

## Deployment Workflow

```text
Local checks
    |
    v
Commit and push to GitHub
    |
    v
Vercel Preview
    |
    v
Review preview
    |
    v
Owner approval
    |
    v
Production deployment
```

## Completion Report

Report:
- checks executed and exact results
- routes tested
- known issues
- security/privacy review
- deployment target and status
- any required environment variables
- rollback/redeployment notes

## Stop Condition

Do not claim production deployment is complete unless Vercel reports success and the deployed site has been verified.
