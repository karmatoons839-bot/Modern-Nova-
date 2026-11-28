# Modern Nova AI

Modern Nova AI is a TanStack Start + React + TypeScript application. This repository contains source code only; bundled logo, screenshot, poster, favicon and other raster image assets are intentionally not included. The interface uses text marks and CSS/Lucide artwork. User-generated media and account uploads remain runtime features backed by configured services.

## Requirements

- Node.js 22 or newer
- Bun (recommended; the repository includes `bun.lock`)
- A configured Supabase project and the server/provider credentials required by the features you enable

## Local development

```bash
git clone <your-repository-url>
cd modernnova-website
cp .env.example .env
# Fill in the required values in .env
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite. Never commit `.env`, service-role keys, provider keys, webhook secrets, or payment secrets.

## Quality checks

```bash
bun run typecheck
bun run lint
bun run test:vitest
bun run build
python3 scripts/telegram_capture.py --validate
```

The configured Vitest command runs Vitest-based tests. Legacy `node:test` files are excluded from Vitest and require a compatible Node/Bun test harness before they can be counted as part of CI coverage. Do not treat the Vitest result as proof that every test file ran.

## Environment

`.env.example` lists the supported variables. Some integrations are optional; the corresponding feature remains unavailable until its provider is configured. `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, Telegram bot credentials and provider API keys must remain server-side. Do not prefix secrets with `VITE_`.

## Database

The project uses Supabase Postgres. SQL migrations are in `drizzle/migrations` and `supabase/migrations`. Apply migrations to a backed-up development/staging database first, then verify the deployed app before production. `drizzle.config.ts` reads `LOVABLE_DB_MIGRATION_URL`; set it only in the migration environment.

## Deployment

The default Vite/Nitro configuration targets the existing Lovable/Cloudflare deployment setup. For another host, configure a supported `NITRO_PRESET` and verify server functions, Supabase auth, storage, scheduled jobs/webhooks and environment variables on that host. A successful local build does not provision external infrastructure or configure provider credentials.

## Project notes

- The website UI is text/CSS/icon based and ships no bundled raster media.
- Script-to-Video can still process media created or uploaded at runtime; those files are not repository assets.
- `scripts/telegram_capture.py --check` is a strict release gate and intentionally fails when public Telegram knowledge captures need review/recapture. `--validate` checks the manifest and tracked source paths without claiming that screenshots are current.
