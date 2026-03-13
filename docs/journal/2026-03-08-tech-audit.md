# 2026-03-08: Tech audit — toolchain modernisation and dependency cleanup

> A focused session with no new features: audit the existing stack, fix what's stale or broken, and leave the codebase in a clean state before real development begins.

## Session goal

Run a full technology audit of the monorepo and act on every finding — replacing dead tooling, upgrading pre-release deps, consolidating versions, scaffolding shared types, and filling in missing DX basics.

## What we built / changed

- Replaced Create React App with Vite (`bfdf99e`)
- Swapped `gpt-4` → `gpt-4o-mini` in the agent (`bfdf99e`)
- Consolidated `ai` package version across frontend and backend (`bfdf99e`)
- Scaffolded `packages/shared` with domain types: `Location`, `Activity`, `TripPlan` (`bfdf99e`)
- Added `packages/backend/.env.example` (`bfdf99e`)
- Upgraded React from RC (`19.0.0-rc.1`) to stable (`19.2.4`) (`bfdf99e`)
- Upgraded `react-leaflet` from RC (`5.0.0-rc.2`) to stable (`5.0.0`) (`bfdf99e`)
- Fixed backend dev script: `tsx` → `tsx watch` for hot-reload (`bfdf99e`)
- Set up ESLint v9 with flat config (`eslint.config.mjs`) (`bfdf99e`)
- Fixed `.gitignore`: CRA build path → Vite `dist/`, generalised `*.tsbuildinfo` (`bfdf99e`)
- Added `rimraf` to `backend` and `shared` so `clean` scripts don't silently fail (`bfdf99e`)

## Key decisions

| Decision | Rationale |
|----------|-----------|
| Vite over CRA | CRA is unmaintained; Vite is faster, lighter, and actively developed |
| `gpt-4o-mini` over `gpt-4` | Faster and cheaper; more than enough for trip planning at this stage |
| ESLint at root, not per-package | Simpler monorepo setup; one config covers all packages |
| `packages/shared` with TypeScript project references | Domain types (`Location`, `Activity`, `TripPlan`) need to be shared; wiring it now avoids drift later |
| pnpm catalogs deferred | Identified as the right fix for version drift but not yet implemented — noted as next step |

## Learnings / surprises

- Removing CRA drops 1000+ packages from the dependency tree. Vite is the obvious replacement — faster, lighter, actively maintained.
- An obvious DX oversight that Claude caught unprompted: the backend dev script was using plain `tsx` instead of `tsx watch`, requiring a manual restart on every change.
- Claude reviewed all dependencies and flagged pre-release versions — the notable catch was React still pinned to `19.0.0-rc.1` (stable `19.2.4` had been out for months) and `react-leaflet` on an RC too.
- As part of the CRA → Vite migration, Claude handled the build output path change (`build/` → `dist/`) and updated `.gitignore` accordingly — easy to miss and silently wrong if left as-is.
- ESLint v9 uses flat config (`eslint.config.mjs`) — the old `.eslintrc` format is gone, and CRA's bundled linting isn't replaced automatically when you remove it.
- Claude caught a version mismatch in the `ai` package between frontend and backend and unified them. Next step: use pnpm catalogs in the root `package.json` to declare shared dependency versions once and reference them across all packages — prevents this class of drift entirely.
- **Where Claude fell short:** The `vitest/config` import (needed when adding a `test` block to `vite.config.ts`) is a well-known pattern — it shipped broken and required user intervention. Should have been right first time.
- **Where Claude fell short:** The ESLint setup works but is incomplete for React — `eslint-plugin-react-hooks` is missing, which catches missing `useEffect` dependencies and other common React bugs.
- **Where Claude fell short:** `@testing-library/user-event` was silently dropped during the CRA → Vite migration and not flagged.
- **Where Claude fell short:** pnpm catalogs as the long-term fix for version drift weren't suggested proactively — they only came up because the user asked.
- **Where Claude fell short:** `pnpm build` from the repo root was never verified end-to-end; only individual packages were tested.

## LinkedIn takeaway

<!--
Short and personal. This is a starting point — tweak before posting.
-->

> I started my trip planner side project the way most side projects start — picking technologies I knew, adding more as I went, not overthinking it.
>
> It wasn't a mess. But a few weeks in, with the project barely started, it already had assumptions baked in: a dead build tool, React pinned to a release candidate, mismatched dependency versions across packages, no linting.
>
> Classic early tech debt. The small stuff that slows you down.
>
> So before writing any real features, I paused and ran a full audit with Claude Code.
> I just asked it plainly: what's wrong with the current setup?
>
> What surprised me — it didn't suggest a full rewrite. Just a focused list of concrete fixes like:
> - Replace Create React App (unmaintained) with Vite — dropped 1,000+ packages overnight
> - Upgrade React from RC to stable (19.2.4 had been out for months)
> - Unify AI SDK versions, add hot-reload, fix a stale `.gitignore`, set up ESLint
> 
>
> It didn't get it perfect on the first try. I still had to nudge it in the right direction and decide what's worth changing and what's not, but it also suggested things I hadn't thought about. With surprisingly little effort, the codebase was in much better shape.
>
> At the end of the session I asked Claude to grade its own work — funny to see it roast itself. :)
>
> This got me curious — I ran a similar audit on one of our repositories at GoodFit and was extremely happy with the results, but I'll share those learnings on a separate occasion.
>
> If you haven't run an AI-assisted audit of your codebase, I strongly encourage you to do so. You will be surprised by how much you can fix, improve and simplify with low effort.
> And if you did — I'd love to hear how you've approached it!
> ---
> _[Full journal entry](./2026-03-08-tech-audit.md)_

## Next up

- [ ] Fix hardcoded `http://localhost:8080` in frontend — use `import.meta.env.VITE_API_URL`
- [ ] Add `eslint-plugin-react-hooks` to ESLint config
- [ ] Add `@testing-library/user-event` back to frontend devDeps
- [ ] Use pnpm catalogs in root `package.json` for shared dependency versions
- [ ] Verify `pnpm build` from repo root builds in correct order (shared → backend/frontend)
- [ ] Wire up first agent tool (`update_trip_plan`) so the AI can actually modify the map
- [ ] Add a system prompt to the agent (Thailand context + when to call tools)
- [ ] Fix map default coordinates — currently London, should be Thailand
- [ ] Import `Location`/`TripPlan` from `@my-ai-app/shared` in `Map.tsx` and agent tool schema
