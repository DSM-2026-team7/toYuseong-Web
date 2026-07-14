# toYuseong-Web Design System

This document is the UI contract for the admin web app. The current scope is a lean hackathon-ready
internal dashboard shell, not a merchant-facing marketing surface.

## 1. Product surface

- Audience: Yuseong-gu district office staff.
- Tone: clear, restrained, operational.
- Priority: fast scanning, obvious status, and low visual noise.

## 2. Color tokens

- `brand-primary`: `#006c5b` for primary admin actions and active navigation.
- `brand-primary-strong`: `#004d40` for hover and pressed states.
- `surface-page`: `#f6f8f7` for the app background.
- `surface-card`: `#ffffff` for cards and panels.
- `text-primary`: `#17211d` for headings and primary content.
- `text-muted`: `#66736e` for secondary copy.
- `border-subtle`: `#dce5e1` for card borders and separators.
- `status-ready-bg`: `#e7f6ee` and `status-ready-text`: `#146c43` for setup-ready states.

## 3. Typography

- Font stack: system UI for Korean and English readability.
- Page title: 30px, 700 weight, tight tracking.
- Section title: 18px, 700 weight.
- Body: 16px regular.
- Supporting text: 14px regular.

## 4. Spacing and radius

- Base spacing unit: 4px.
- Page padding: 24px mobile, 32px desktop.
- Card padding: 24px.
- Card radius: 20px.
- Button radius: 12px.

## 5. Components

- `AppShell`: page-level wrapper with one header, one main landmark, and a restrained status badge.
- `DashboardPage`: bootstrap confirmation screen that lists installed foundations and next build areas.
- Primary links/buttons use `brand-primary`, white text, visible focus rings, and no decorative motion.

## 6. Responsive behavior

- Single-column layout on mobile.
- Two-column summary grid from tablet width upward.
- Use `min-h-dvh` for full viewport shells.

## 7. Accepted debt

- No production design for real merchant/coupon workflows yet because exact admin feature scope is TBD.
- The shell intentionally avoids logo/brand asset decisions until the user confirms visual direction.
