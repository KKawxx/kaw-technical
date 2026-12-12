# Phase 5 Prompt — Quality Assurance and Deployment

Read 00-Master-Instructions.md, Master-Project-Brief.md, Technical-Schema-Implementation.md, README.md, REQUIREMENTS.md, and deployment configuration before acting.

## Objective

Verify the completed Portfolio and prepare a safe Preview-to-Production release.

## Quality gates

Run the repository's actual commands:
1. npm ci
2. npm run typecheck
3. npm run lint
4. npm run test:run
5. npm run content:validate
6. npm run build

The GitHub Actions workflow should run the same quality gates on pull requests and pushes to main. Inspect actual run status and logs; never assume it passed.

## Functional verification

- Verify every implemented route and its not-found behavior.
- Verify Knowledge drafts are absent from public lists, search, routes, metadata, and sitemap.
- Verify Projects are public only when visibility is published; lifecycle status must not affect visibility.
- Verify Profile and Certification content against the owner-approved public-data policy.
- Verify search, filters, related content, and empty states where implemented.
- Verify navigation, links, and contact details are real and owner-approved.

## Visual and accessibility verification

- Review desktop, tablet, and mobile screenshots.
- Check responsive overflow, long titles, tags, tables, code, and mixed-language content.
- Check semantic headings, keyboard navigation, visible focus, image alt text, contrast, reduced motion, and touch target sizes.
- Check that the typography renders all intended scripts correctly.

## Security and SEO

- Preserve MDX restrictions and server-only boundaries.
- Check for credentials, secrets, private IP addresses, confidential customer/employer data, and internal diagrams.
- Check metadata, canonical URLs, sitemap, robots, and draft exclusion.
- Never commit environment secrets. Document required environment variables without exposing values.

## Deployment workflow

~~~text
Local quality gates
       |
       v
Pull request and GitHub Actions
       |
       v
Vercel Preview
       |
       v
Owner review and approval
       |
       v
Production deployment
       |
       v
Post-deployment route and content verification
~~~

Do not deploy to a public production domain without explicit owner approval.

## Completion report

Report exact command outputs, workflow run links/status, routes checked, visual/a11y findings, security/privacy review, deployment status, environment requirements, rollback notes, and remaining risks.

Do not claim production deployment is complete unless the provider reports success and the live site has been verified.
