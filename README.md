# NOVYA Developer Dashboard

Next.js 16, React 19, NextAuth v5 Credentials, Axios, TanStack Query and Tailwind. The visual reference is `../developer-dashboard.pdf` (115 pages); the behavior contract is business-logic PDF 05, with shared contracts from PDFs 00 and 08.

## Local setup

1. Install dependencies with `npm install`.
2. Configure `.env` using `.env.example`. `NEXT_PUBLIC_BASE_URL` must include `/api/v1` and match the backend port (currently `5009`). Use a private random `AUTH_SECRET` and set `AUTH_URL=http://localhost:3005`.
3. Start `backendKoraAi`, then run `npm run dev` here.
4. Open `http://localhost:3005/login`.

The local credentials file is `../backendKoraAi/.env.developer-login.local`; it is ignored by Git. Do not commit or publish it. `node scripts/check-login.mjs` verifies the NextAuth credentials exchange, scoped session cookie and authenticated dashboard using this local account.

## Authentication and scope

Login, forgot password, OTP verification, reset password and staff invitation activation use the existing backend authentication endpoints. Only active `developer` and `developer_lead` memberships with `devops.read` enter this application. Mutations require `devops.write`; team views require `developer_lead` and `devops.team`. Session cookies use a Developer-specific name so localhost dashboards do not overwrite one another.

The provided account is a regular Developer. An administrator assigns service ownership and environment references before engineering records become visible. Team Lead navigation is available only to a properly assigned lead.

## Surfaces

- Overview, personal Assistant, Folders, Investigations, Actions, Brain and History.
- Learn: Knowledge, Courses, lesson player, assessment, completion, progress, Help Center and private documentation feedback.
- Tasks, internal Inbox, connected email, Calendar and guided engineering Workflows.
- Workspace: Developer Hub, incidents, systems/services, observability/traces, Code Studio, deployments, releases and environments.
- Office: documents, sheets, presentations, revision history, sharing, import/export.
- Media: library, uploads, asset details/usage/versions, collections/sharing, brand assets and storage views.
- Team Lead: direct-report tasks, week/day views, developers, projects, ownership, coaching, preferences and delegated access review.
- Personal Settings and NOVYA Go distribution information.

`design-coverage.json` maps every PDF page to its route or interactive state. A mapped state is not a pixel-diff certification.

## Engineering execution boundaries

Code Studio saves proposed source files with optimistic revision checks. Independent review binds to a specific revision; editing invalidates review, checks and preview. Drafts are not repository commits.

Deployment and temporary-access requests create canonical Admin approvals. Approval does not run CI/CD or activate provider permissions. Real repository/CI preview, production execution, secret-vault activation and mobile distribution require configured external providers; unavailable checks and previews are shown explicitly.

## Validation

```powershell
npm run lint
npm run build
node scripts/check-login.mjs
```

Backend integration and regression tests are documented in `../backendKoraAi/DEVELOPER_DASHBOARD_API.md`.

The login page has been inspected in native Chrome. The browser access host was unavailable for full automated screenshot comparison; exact visual parity across all 115 reference pages remains unverified.

