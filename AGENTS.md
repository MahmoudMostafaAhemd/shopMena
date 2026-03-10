# Repository Guidelines

## Project Structure & Module Organization
This repository is a Next.js App Router project (`next@16`) using TypeScript.
- `src/app/`: routes, layouts, API handlers, and locale route groups (for example `src/app/[locale]/(public)`).
- `src/components/`: UI and feature components (`ui/`, `layout/`, `landing/`, `storefront/`, `analytics/`).
- `src/lib/`, `src/hooks/`, `src/config/`: shared logic, custom hooks, and constants.
- `messages/`: localization message files.
- `public/`: static assets.
- `supabase/`: database config, SQL migrations, and seed data.

Use the `@/*` import alias (configured in `tsconfig.json`) instead of deep relative paths.

## Build, Test, and Development Commands
- `npm run dev`: start local development server at `http://localhost:3000`.
- `npm run build`: build production artifacts.
- `npm run start`: run the production build locally.
- `npm run lint`: run ESLint (Next.js core-web-vitals + TypeScript config).

Before opening a PR, run:
```bash
npm run lint && npm run build
```

## Coding Style & Naming Conventions
- Language: TypeScript + React function components.
- Follow existing formatting in files: 2-space indentation, no semicolons, and consistent quote style per file.
- Components: `PascalCase` filenames (for example `DashboardSidebar.tsx`).
- Hooks/utilities/config: `camelCase` or `kebab-case` (for example `useUser.ts`, `payment-methods.ts`).
- Prefer composition from `src/components/ui` and helpers from `src/lib/utils`.

## Testing Guidelines
There is currently no dedicated automated test runner configured in `package.json`.
- Minimum gate: `npm run lint` and successful `npm run build`.
- For UI or workflow changes, include manual verification steps in the PR (route tested, locale checked, auth path validated).
- If you add tests, colocate them near the feature (for example `ComponentName.test.tsx`) and document the run command.

## Commit & Pull Request Guidelines
Git history is minimal (currently starts with `Initial commit from Create Next App`), so use clear imperative commit messages:
- `Add locale-aware storefront section ordering`
- `Fix Supabase callback redirect validation`

PRs should include:
- concise summary and rationale,
- linked issue/task,
- screenshots or short recordings for UI changes,
- notes for env vars, migrations, or breaking changes.

## Security & Configuration Tips
- Copy `.env.example` to `.env.local` and never commit secrets.
- Keep `SUPABASE_SERVICE_ROLE_KEY` server-only; expose only `NEXT_PUBLIC_*` values to the client.
