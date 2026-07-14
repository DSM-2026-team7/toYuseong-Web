# toYuseong-Web

유성구청 담당자가 지역 상권 쿠폰 시스템을 관리하기 위한 관리자 웹 앱입니다. 상인용 모바일 앱은
Sibling repo인 `../toYuseong-FE`에서 관리합니다.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS v4
- React Router
- TanStack Query
- Zustand
- ky
- Biome

## Scripts

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
```

## Project structure

- `src/app`: app-level providers and router wiring
- `src/pages`: route pages
- `src/components`: reusable UI components
- `src/hooks`: shared React hooks
- `src/lib`: external clients and low-level utilities
- `src/queries`: TanStack Query clients and query definitions
- `src/stores`: Zustand stores
- `src/types`: shared TypeScript types

## Environment

`src/lib/apiClient.ts` reads `VITE_API_BASE_URL`. If the variable is not set, API calls default to
`https://toyuseong-be.onrender.com`.

```bash
VITE_API_BASE_URL=https://example.com/api pnpm dev
```

## Notes

- Keep this app government-staff-facing only. Merchant-facing flows belong in `../toYuseong-FE`.
- Confirm the exact admin feature scope before building production screens.
- Update `DESIGN.md` before adding new visual primitives or design tokens.
