# Curio source recovery audit

Audit date: 2026-12-21

## Safety boundary
This branch is isolated recovery work. The original production deployment and its aliases have not been changed. Do not promote this branch or deploy it to the original production project.

## Branch comparison
- `main` (01ac980): documentation only (README and RECOVERY_NOTES).
- `backup/original-recovery` (5868eef): 42 tree entries, including eight original rendered HTML route snapshots and a partial set of original source/config files.
- `recovery/preview-source` (9cc1a6e): 49 tree entries, including the consolidated Curio application component, app routes, styles, and API route implementations. It did not include the original rendered HTML snapshot directory or several older source-only routes/pages.

## Changes in this audit branch
- Started from `recovery/preview-source`.
- Added root-level `package.json`, `next.config.ts`, and `tsconfig.json` because the recovered copies were incorrectly nested under `src/`. The root TypeScript alias points to `src/*`.
- Merged the eight original rendered route snapshots under `recovered-assets/html/`.
- Restored unique source files present in the older backup: create, profile, and saved page entrypoints; the community follow API route; and the older auth helper.

## Still missing / not verified
- This is not a complete copy of the original production source project.
- The original Vercel deployment's source-file listing endpoint does not expose a file tree for that deployment. Direct file-content retrieval is truncated for large source files, so it cannot currently supply complete original CSS and TSX files.
- No complete original asset directory, lockfile, migrations/schema history, or full original project ZIP has been verified in the ChatGPT Library.
- The original runtime HTML snapshots are reference captures, not a replacement for their original React/Next.js source.
- Environment secrets are intentionally not copied.

## Next verification
1. Run a clean install and production build from this branch in the isolated preview project.
2. Resolve build errors only on this branch.
3. Compare all routes and mobile rendering against the untouched original deployment.
4. Keep production untouched until recovery is complete and explicitly approved.
