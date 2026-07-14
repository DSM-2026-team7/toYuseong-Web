# toYuseong-Web Design System

This repo implements only the government-staff-facing web admin. Consumer and merchant mobile app
screens from `로컬 상권 쿠폰 디자인 시스템/` are reference material for the sibling app, not this
project.

## 1. Product surface

- Audience: 유성구청 staff.
- Surface: desktop-first admin console for local commerce coupon operations.
- Core screens to implement here:
  - Admin Login
  - Admin Password Change
  - Admin Console
  - Admin Merchant Review
  - Admin Settlement
  - Admin Pass Manage

## 2. Design metaphor

The source design system uses a physical ticket metaphor: coupons and passes should feel like
paper tickets with restrained borders, cool neutral surfaces, mono numbers, and condensed chrome
labels. The admin web keeps the same tokens but applies them as a quiet operational console.

## 3. Color tokens

Use CSS variables from `src/styles/tokens/colors.css`.

- Background: `--bg`
- Surface/card: `--surface`
- Sunken controls: `--surface-sunken`
- Border: `--border`
- Main text: `--ink`
- Muted text: `--ink-muted`
- Primary action/navigation: `--primary`
- Important settlement amount accent: `--accent`
- Time/waiting status: `--warning`
- Success/completed status: `--success`
- Error/reject status: `--error`

## 4. Typography

Use CSS variables from `src/styles/tokens/typography.css`.

- Korean content: `--font-sans` (Pretendard)
- Admin chrome labels: `--font-cond` with uppercase and letter spacing
- Numeric values, money, dates, counts: `--font-mono`
- Korean wrapping: `word-break: keep-all`

## 5. Spacing, radius, and material

Use CSS variables from `src/styles/tokens/spacing.css` and `src/styles/tokens/material.css`.

- Desktop shell sidebar: 248px.
- App frame: light only.
- Cards and tables: border + cool paper surface.
- Floating affordances only: `--elevation-float`.
- Avoid arbitrary shadows and warm backgrounds.

## 6. Components

- `AppShell`: admin sidebar + topbar + scrollable main area.
- `AuthFrame`, `AuthCard`, `AuthBrandHeader`, `AuthField`, `AuthAlert`, `AuthButton`:
  centered issued-account authentication surfaces from `Admin Login.dc.html`.
- `DashboardPage`: initial admin console dashboard using real DOM cards and tables.
- Later admin pages should reuse the same shell and token classes.

## 8. Authentication surface

Source reference: `로컬 상권 쿠폰 디자인 시스템 (1)/components/ticket/Admin Login.dc.html`.

- Login is issued-account only. Do not add signup, social login, or public password reset links.
- Default card width: 400px. Use the same light paper surface, 16px card radius, token borders, and
  `--elevation-float`-level shadow treatment from the design file.
- Login states: default, missing-field inline error, authentication failure banner, loading, account
  locked warning.
- First-login password change states: form, validation error, loading, completion state that returns
  to dashboard.
- Password rules shown in the UI are intentionally minimal until API/security policy is provided.

## 7. Implementation guardrails

- Do not implement mobile app screens in this repo.
- Do not use emoji as icons.
- Do not use color alone for statuses; include labels.
- Keep Korean text readable and avoid syllable-level wrapping.
- Use the provided token files rather than inventing new colors.
