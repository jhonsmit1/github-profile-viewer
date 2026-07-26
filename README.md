# GitHub Profile Viewer

Frontend application built with **Next.js 14** (App Router) that displays GitHub user profiles by consuming the custom NestJS API. It generates a fully static export ready to deploy on **AWS S3 + CloudFront**.

## Table of contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Running locally](#running-locally)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Testing](#testing)
- [Code style (Prettier)](#code-style-prettier)
- [Deployment](#deployment)
- [Project structure](#project-structure)

## Features

- **`GET /user/:username`** — consumes the backend endpoint and renders a complete profile card.
- Clean **layered architecture** (types → services → hooks → components → pages) mirroring the backend's hexagonal approach.
- Dark theme inspired by GitHub's UI using **Tailwind CSS**.
- Responsive design that works on mobile, tablet, and desktop.
- Loading skeleton for perceived performance.
- Consistent error handling displaying the backend's error contract.
- Search functionality to look up any GitHub user.
- Static export (`output: 'export'`) for serverless hosting on S3.

## Architecture

The frontend follows a layered approach analogous to the backend's hexagonal architecture:

```
app/page.tsx (orchestration — like a controller)
      │  uses
      ▼
hooks/ (application logic — like use cases)
      │  calls
      ▼
services/ (API communication — like infrastructure adapters)
      │  returns
      ▼
types/ (domain models — like entities/DTOs)
      ▲  consumed by
      │
components/ (pure presentation — renders props)
```

- **Types** — framework-agnostic interfaces mirroring the backend's DTOs.
- **Services** — HTTP client layer that communicates with the API and maps errors.
- **Hooks** — state management and data-fetching logic (equivalent to use cases).
- **Components** — purely presentational React components that only receive props.
- **App** — page-level orchestration wiring hooks to components.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router, static export)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Jest](https://jestjs.io/) + [Testing Library](https://testing-library.com/)
- [Prettier](https://prettier.io/) + [ESLint](https://eslint.org/)
- [GitHub Actions](https://docs.github.com/en/actions) for CI/CD

## Getting started

### Prerequisites

- Node.js 20+
- npm 9+

### Install

```bash
npm install
```

## Running locally

Starts the Next.js development server (default port `3000`):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment variables

| Variable | Default | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | `https://bn7i8i8n39.execute-api.us-east-1.amazonaws.com/dev` | Base URL of the NestJS backend API. |

## Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Generate a static production build (`out/`). |
| `npm run start` | Serve the production build locally. |
| `npm run lint` | Lint with ESLint. |
| `npm run format:check` | Check formatting with Prettier. |
| `npm run format:fix` | Apply formatting with Prettier. |
| `npm run test` | Run unit tests. |
| `npm run test:watch` | Run tests in watch mode. |
| `npm run test:cov` | Run tests with coverage. |

## Testing

```bash
# unit tests
npm run test

# watch mode
npm run test:watch

# coverage
npm run test:cov
```

## Code style (Prettier)

Formatting is enforced with Prettier (config in `.prettierrc`), sharing the same configuration as the backend:

```bash
# check without modifying files
npm run format:check

# format all files
npm run format:fix
```

## Deployment

Deployment is automated via GitHub Actions (`.github/workflows/deploy.yml`): pushing to `main` builds the static export and syncs it to an S3 bucket.

### Required GitHub Secrets

| Secret | Description |
| --- | --- |
| `AWS_ACCESS_KEY_ID` | AWS IAM access key. |
| `AWS_SECRET_ACCESS_KEY` | AWS IAM secret key. |
| `S3_BUCKET_NAME` | Name of the S3 bucket configured for static hosting. |
| `CLOUDFRONT_DISTRIBUTION_ID` | _(Optional)_ CloudFront distribution ID for cache invalidation. |

### Manual deployment

```bash
npm run build
aws s3 sync out/ s3://YOUR_BUCKET_NAME --delete
```

## Project structure

```
src/
├── app/
│   ├── globals.css              # Global styles (Tailwind directives)
│   ├── layout.tsx               # Root layout (metadata + HTML shell)
│   └── page.tsx                 # Home page (orchestrates hook + components)
├── components/
│   ├── icons/
│   │   └── index.tsx            # Reusable SVG icon components
│   ├── profile/
│   │   ├── profile-card.tsx     # Main profile display component
│   │   └── profile-skeleton.tsx # Loading skeleton placeholder
│   └── ui/
│       ├── detail-row.tsx       # Generic detail row (icon + label + value)
│       ├── error-message.tsx    # Error display component
│       ├── search-bar.tsx       # Username search input
│       └── stat-item.tsx        # Numeric stat display
├── hooks/
│   └── use-github-user.ts      # Data-fetching hook (application logic)
├── services/
│   └── github-api.service.ts   # API client (infrastructure layer)
└── types/
    └── github-user.ts          # Domain interfaces (GithubUser, ApiError)
```

## License

UNLICENSED — private project.
