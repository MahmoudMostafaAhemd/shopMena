# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run dev          # Start dev server (uses node directly due to Node 24 + npx symlink issue)

# Build & lint
npm run build        # Production build
npm run lint         # ESLint

# No test suite configured yet
```

> **Note:** `npx next` may fail on Node 24 due to a symlink issue. All scripts invoke `node node_modules/next/dist/bin/next` directly — keep that pattern.

## Environment Setup

Create `.env.local` with:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Run Supabase migrations in order before first use:
```
supabase/migrations/00001_initial_schema.sql
supabase/migrations/00002_rls_policies.sql
supabase/migrations/00003_storage_buckets.sql
supabase/migrations/00004_functions.sql
supabase/migrations/00005_storefront_sections.sql
```

## Architecture Overview

**ShopMena** is a creator affiliate commerce platform for the MENA region (similar to shopmy.us). Creators build storefronts with affiliate links; brands create programs that creators apply to.

### Route Structure

All pages live under `src/app/[locale]/` with Arabic (`ar`) as the default locale (prefix always present):

| Route group | Path | Purpose |
|---|---|---|
| `(auth)` | `/[locale]/login`, `/signup/creator`, `/signup/brand` | Unauthenticated flows |
| `(creator)` | `/[locale]/dashboard/*` | Creator dashboard |
| `(brand)` | `/[locale]/brand/*` | Brand dashboard |
| `(public)` | `/[locale]/[handle]`, `/[locale]/explore` | Public storefronts |
| API | `/r/[linkCode]` | Affiliate redirect (edge, bypasses locale middleware) |
| API | `/api/auth/callback` | Supabase OAuth callback |
| API | `/api/meta` | OG metadata |

**Important URL quirk:** Next.js treats `@` in directory names as parallel routes. Public storefronts use `/{locale}/{handle}` (no `@`). The middleware and `next.config.ts` both redirect `/@handle` → `/ar/handle`.

### Affiliate Redirect Flow (`/r/[linkCode]`)

Edge runtime route. On each visit:
1. Looks up `affiliate_links` by `link_code`
2. Detects visitor country from `x-vercel-ip-country` / `CF-IPCountry` headers
3. Matches `geo_rules` JSONB array to pick the right regional store URL
4. Fire-and-forgets click tracking (`click_events` insert + `increment_link_clicks` RPC)
5. Returns 307 redirect with `no-store` cache headers

### Database Schema (Supabase/PostgreSQL)

Key tables and relationships:
- `profiles` → extends `auth.users` (role: `creator | brand | admin`)
- `creator_profiles` → handle, bio, storefront_theme; has 1:1 with `profiles`
- `brand_profiles` → brand metadata; has 1:1 with `profiles`
- `affiliate_programs` → created by brands; creators apply via `program_applications`
- `affiliate_links` → creator-generated links with `geo_rules: JSONB[]` and `link_code`
- `storefront_sections` → ordered sections on a creator's page (type: `shelves | social | custom`)
- `shelves` → within a section; contains `shelf_items` → `affiliate_links`
- `posts` → within a section; contains `post_products` → `affiliate_links`
- `click_events` / `conversions` → analytics
- `payout_requests` → withdrawal requests (methods: fawry, stc_pay, payoneer, bank_transfer)

All tables use RLS. Public reads are open; writes require ownership via `auth.uid()` join through `creator_profiles`.

### Supabase Clients

- **Browser:** `src/lib/supabase/client.ts` — `createBrowserClient` without generic type (avoids TS conflicts with the type definitions)
- **Server:** `src/lib/supabase/server.ts` — `createServerClient` with Next.js cookie store
- **Service role:** Created inline in API routes that need to bypass RLS (e.g., click tracking in `/r/[linkCode]`)
- **Do not** pass `Database` generic type to client constructors — it causes TypeScript errors

### i18n / RTL

- `next-intl` v4, configured via `src/lib/i18n/routing.ts`
- Locales: `['en', 'ar']`, default: `'ar'`, prefix: `'always'`
- Translations in `messages/en.json` and `messages/ar.json`
- `DirectionProvider` (`src/components/layout/DirectionProvider.tsx`) sets `dir=rtl|ltr` on the page wrapper
- Font: Cairo (`--font-cairo`) for RTL, Inter (`--font-inter`) for LTR — switched via CSS `[dir="rtl"]` selector
- All bilingual DB fields follow the pattern `name` / `name_ar`, `bio` / `bio_ar`

### Styling

- **Tailwind CSS v4** — no `tailwind.config.ts`; configured entirely in `src/app/globals.css` via `@theme inline`
- **shadcn/ui** components in `src/components/ui/` — add new ones with `npx shadcn add <component>`
- Brand palette (OKLCH): background `oklch(0.98 0.006 85)`, foreground `oklch(0.1 0 0)`, gold accent `oklch(0.75 0.09 72)`
- Custom CSS animations defined in globals.css: `animate-fade-in-up`, `animate-marquee`, `animate-float`, etc.
- RTL-aware utilities via `tailwindcss-rtl` package

### Key Libraries

| Library | Use |
|---|---|
| `nanoid` | Generating short `link_code` values for affiliate links |
| `@dnd-kit/*` | Drag-and-drop reordering of storefront sections/shelves/posts |
| `react-hook-form` + `zod` | All forms |
| `recharts` | Analytics charts |
| `zustand` | Client state |
| `sonner` | Toast notifications |
