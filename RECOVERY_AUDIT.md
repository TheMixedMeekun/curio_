# Curio source recovery audit

Audit date: 2026-12-21

## Safety boundary
This branch is isolated recovery work. The original production deployment and its aliases have not been changed. Do not promote this branch or deploy it to the original production project.

## Original deployment evidence
- Original production deployment: `dpl_8Wn2qvYhkQGWLL3zcMvqhAKKpHh2`.
- The deployment source-file listing is available and returned 86 entries (28 source/config files plus generated route outputs); it is complete according to Vercel's response.
- The source tree contains original app routes, CSS files, config, and auth/database helpers. The deployed source paths are malformed with repeated nested `src/` segments.
- Direct Vercel source-file content retrieval truncates larger base64 strings. Therefore, the complete original TSX and CSS source files have not yet been recovered through that endpoint.
- The live production site's public CSS and JavaScript assets are accessible and were recovered directly from the untouched deployment.

## Branch comparison
- `main` (01ac980): documentation only.
- `backup/original-recovery` (5868eef): 42 tree entries, including eight original rendered HTML route snapshots and a partial set of source/config files.
- `recovery/preview-source` (9cc1a6e): consolidated app component, app routes, styles, and API route implementations, but its current design/content differs from the original production site.

## Recovered into this branch
- Root-level `package.json`, `next.config.ts`, and `tsconfig.json` for an independently buildable recovery project.
- Eight original rendered route snapshots under `recovered-assets/html/`.
- Unique older source files for create, profile, saved, follow API, and auth helper.
- Exact original production stylesheet from `/_next/static/immutable/chunks/2fc33q4s5lx-t.css` saved as `recovered-assets/css/original-production.css` (64,289 characters). It includes the original universe, reading room, expedition, playground, and community selectors.
- Five route-specific JavaScript bundles and seven shared JavaScript/runtime bundles saved under `recovered-assets/js/`. These are original deployed build assets, not editable TypeScript source.

## Still missing / not verified
- Complete original React/Next TypeScript page source and original uncompiled component source.
- Original standalone asset directory (images/fonts and any other non-bundled assets).
- Original lockfile, migrations/schema history, and complete project ZIP.
- Environment secrets are intentionally not copied.
- Rendered HTML snapshots and compiled JS bundles are recovery evidence/assets, not a substitute for complete original source.

## Next steps
1. Recover original page/component source from the deployment's compiled route bundles and remaining source records where feasible.
2. Identify and recover original image/font assets referenced by the live pages.
3. Reconstruct the original routes in the isolated recovery app using the recovered markup/styles/assets.
4. Build and visually test every route, including mobile, against the untouched production deployment.
5. Keep production untouched until recovery is complete and explicitly approved.
