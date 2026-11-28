# GitHub source audit — 2026-11-27

## Source-only changes made

- Removed all bundled raster/media files from `public/` and `src/assets/`.
- Replaced local logo dependencies in the header, auth, maintenance and splash screens with a text-only `N` mark.
- Removed favicon references and notification icon paths that would point to missing files.
- Removed the site-content admin image-upload editor and restricted site-content publishing to text fields.
- Removed the unused source-ZIP export component and server function.
- Removed archived, unreferenced original image/thumbnail API folders and old Zorvexa script archive; the active voice catalogue remains in `src/data/voices.json`.
- Corrected the editable home/tool copy registry to match the current five tools, and marked the retired Image/Thumbnail website pages discontinued in Telegram knowledge.
- Added a guarded SQL data migration to replace only known retired default site copy; custom admin-authored copy is preserved.
- Added `.env` ignore rules, a GitHub-oriented README, TypeScript/Vitest scripts and a CI workflow.
- Fixed the Telegram capture script's stale source-file list and added `--validate`. The strict `--check` still fails while captures are stale; this is intentional and avoids claiming screenshots are current.

## Verification performed

- ZIP extracted and source tree inspected.
- JSON manifests and migration journal parsed successfully.
- `scripts/telegram_capture.py --validate` passes and reports that a review/recapture is still required.
- Confirmed no bundled `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.ico`, `.bmp`, `.mp4`, `.mp3` or `.wav` files remain in the project tree.
- `tsc --noEmit` could not run because dependencies are not installed (`vite/client` type definitions are unavailable).
- `npm install` timed out before creating `node_modules`; therefore lint, Vitest and production build have not been verified here.

## Remaining external / owner actions

1. Run `bun install --frozen-lockfile`, then typecheck, lint, Vitest and production build on a machine with package-registry access.
2. Review the guarded SQL migration on a staging database backup, then apply the Drizzle migration before deployment.
3. Deploy the code and recapture the public Telegram knowledge screenshots; run the strict `python3 scripts/telegram_capture.py --check` after the manifest is refreshed.
4. Complete live Supabase auth/storage/RLS and migration verification.
5. Complete live Google OAuth, email confirmation/recovery, Razorpay/UPI payment and webhook tests using real owner credentials.
6. Finish Telegram owner verification, bot membership, `/help` reply readback, group delivery and publication checks.
7. Supply SMTP host/port/security/sender/credentials for independent-hosting email.
8. Supply and commission the VPS/hosting connector and the Script-to-Video renderer destination; local source code alone cannot provision these services.
9. Complete fluent language review, audible voice-quality checks and real Android/device acceptance.

## Important distinction

The repository contains no bundled image files. Runtime features may still accept or generate media (for example, Script-to-Video scene assets, SFX audio and user uploads); those are application runtime data, not checked-in media assets. This audit does not claim that external services are configured or that production workflows have passed live acceptance.
