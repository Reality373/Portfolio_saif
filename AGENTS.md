# Repository Guidelines

## Project Structure & Module Organization

This portfolio uses Next.js 14’s App Router, React 18, TypeScript, Tailwind CSS, and Framer Motion.

- `app/` contains the page, root layout, global styles, and `api/github/route.ts` endpoint.
- `components/` contains reusable UI, portfolio sections, modals, and interactive automotive simulators.
- `lib/` holds portfolio data, animation helpers, and GitHub integration logic; `types/` contains shared TypeScript definitions.
- `public/` serves static assets, including downloadable resumes in `public/resumes/`.
- `Stories/` stores Markdown narratives; `lib/stories.ts` contains the application’s story data.
- `docs/` holds design notes, implementation plans, and resume sources. Resume generation lives in `docs/resume/build.sh`.

## Build, Test, and Development Commands

Run commands from the repository root:

- `npm install`: install dependencies.
- `npm run dev`: start the local development server, normally at `http://localhost:3000`.
- `npm run build`: create a production build and run Next.js build checks.
- `npm start`: serve the production build after building.
- `npm run lint`: run ESLint using `next/core-web-vitals`.

## Coding Style & Naming Conventions

Match existing code: two-space indentation, single-quoted TypeScript strings, semicolons, and double-quoted JSX attributes. Use PascalCase component filenames such as `StoryCard.tsx`, camelCase functions and variables, and descriptive TypeScript interfaces. Prefer `@/` imports for root-relative modules.

Keep TypeScript strict and avoid unused locals or parameters. Add `'use client'` to client entry points requiring hooks or browser APIs. Reuse Tailwind theme tokens and existing animation helpers. ESLint is configured; no dedicated formatter configuration is present.

## Testing Guidelines

No automated test framework, test script, or coverage threshold is currently configured. For application changes, run lint and the production build. Manually verify affected features on desktop and mobile, including keyboard navigation, theme switching, story dialogs, simulators, and resume links as applicable. Check GitHub loading and failure behavior when modifying that integration.

## Commit & Pull Request Guidelines

History uses prefixes such as `feat:`, `refactor:`, and `style:` with descriptive action-oriented summaries. Follow that pattern and keep commits focused.

PRs should explain the change, list validation performed, link relevant issues, and include screenshots for visual updates. Identify any content or resume asset changes explicitly. Keep credentials in ignored local environment files and out of commits.
