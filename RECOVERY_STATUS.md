# Curio recovery status

Recovered from Vercel preview deployment `dpl_HXJCpL9pQYtzrBrq9ZwyusgwEYcN` into this branch:

- API routes for auth, community comments/reactions, expedition challenges/submissions, playground scoring, read comments, and saved reads.
- App route entrypoints for home, community, expeditions, playground, and reads.
- App layout and supporting auth/database/config/package/TypeScript files.

Not yet recovered: `src/components/curio-app.tsx`, `src/app/globals.css`, and `src/app/api/community/route.ts`. Vercel's file-content response truncates these larger files before the complete source is returned, so the partial responses were intentionally not committed. The preview deployment also previously failed TypeScript checks in `components/curio-app.tsx` because of function calls missing required arguments.

The live production Vercel deployment was not modified. This branch is a recovery workspace, not a deployable complete application yet.
