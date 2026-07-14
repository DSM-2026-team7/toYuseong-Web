# toYuseong-Web — Agent Handoff

## What this project is

`toYuseong-Web` is the **admin web app for 유성구청 (Yuseong-gu district office) staff**, part of the
`toYuseong` hackathon project by team `DSM-2026-team7`. It manages the local commerce coupon system
that the sibling mobile app serves to merchants.

- Sibling repo: `../toYuseong-FE` — React Native/Expo app used by **사장님 (merchants)**.
  Merchant-facing features live there, not here.
- This repo is **government-staff-facing only** (admin dashboard: managing merchants/coupons/etc.
  — exact feature set TBD, confirm with user before building screens).
- GitHub: https://github.com/DSM-2026-team7/toYuseong-Web.git (was empty when cloned).
- Context: this is a **hackathon** — keep the stack and scope lean, don't over-engineer.

## Decisions already made (with the user)

- Purpose confirmed as above (admin web, separate from the merchant mobile app).
- Stack: **Vite + React + TypeScript + Tailwind CSS**, chosen for hackathon speed as a plain SPA
  (no SSR/Next.js needed).
- Should stay loosely consistent with `toYuseong-FE`'s conventions where sensible: pnpm as package
  manager, TanStack Query for server state, Zustand for client state, Biome for lint/format.
  Not a hard requirement — just avoid needless divergence between the two codebases.
- `toYuseong-FE/DESIGN.md` has the visual design system (colors, type scale, spacing) for the
  mobile app. Worth checking before building admin UI, in case the user wants visual consistency —
  but confirm, since an internal admin tool may reasonably look different.

## Current state (as of handoff)

- Repo cloned locally, was empty on GitHub — no prior commits.
- Ran `pnpm create vite@latest . --template react-ts` — scaffold exists (`package.json`,
  `index.html`, `src/`, `vite.config.ts`, default `.oxlintrc.json`).
- **`pnpm install` has NOT been run yet** — `node_modules` doesn't exist.
- No Tailwind, router, TanStack Query, Zustand, or Biome added yet.
- Nothing committed to git yet.

## Next steps

1. `pnpm install` to pull the Vite scaffold deps.
2. Add Tailwind CSS (Vite has no NativeWind-style version constraint here, so Tailwind 4 is fine
   unless there's a reason to match FE's Tailwind 3.4).
3. Add core libs: `react-router-dom`, `@tanstack/react-query`, `zustand`, and a small API client
   (`ky` or `axios` — pick one, don't add both).
4. Decide on lint/format: Vite scaffolded `oxlint` by default — either keep it or swap to Biome to
   match `toYuseong-FE`'s tooling. Don't run both.
5. Create `src/` structure mirroring FE for familiarity: `pages/`, `components/`, `hooks/`, `lib/`,
   `stores/`, `queries/`, `types/`.
6. Write a README documenting stack, scripts, and structure (see `toYuseong-FE/README.md` for the
   sibling project's format/tone).
7. Verify `pnpm dev` boots cleanly before building features.
8. First commit — nothing has been committed yet, confirm with user before pushing to the
   `DSM-2026-team7/toYuseong-Web` remote.
