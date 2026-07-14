import type { ReactNode } from "react"
import { NavLink } from "react-router-dom"
import { useSessionStore } from "../stores/sessionStore"

type AppShellProps = {
  readonly children: ReactNode
}

const navigationItems = [
  { icon: "dashboard", label: "대시보드", badge: null, path: "/" },
  { icon: "receipt", label: "정산", badge: "3", path: "/settlements" },
  { icon: "store", label: "가맹점", badge: "5", path: "/merchants" },
  { icon: "pass", label: "패스 관리", badge: null, path: "/passes" },
] as const

export function AppShell({ children }: AppShellProps) {
  const staffName = useSessionStore((state) => state.staffName)
  const staffInitial = staffName.trim().slice(0, 1) || "관"

  return (
    <div className="min-h-dvh bg-[var(--surface-sunken)] p-0 text-[var(--ink)] lg:p-10">
      <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] overflow-hidden border-[var(--border)] border-y bg-[var(--bg)] lg:h-[900px] lg:min-h-0 lg:rounded-2xl lg:border lg:shadow-[0_22px_48px_rgba(35,41,43,.13)]">
        <aside className="hidden w-[248px] flex-none flex-col border-[var(--border)] border-r bg-[var(--surface)] lg:flex">
          <div className="flex items-center gap-3 border-[var(--border)] border-b px-5 pt-[22px] pb-[18px]">
            <div className="flex size-[34px] flex-none items-center justify-center rounded-[9px] bg-[var(--primary)] font-bold text-[var(--primary-fg)]">
              <TicketIcon />
            </div>
            <div className="min-w-0">
              <div className="font-semibold font-[var(--font-cond)] text-[10px] text-[var(--ink-faint)] uppercase tracking-[.08em]">
                유성으로
              </div>
              <div className="font-bold text-[15px] text-[var(--ink)]">관리자 콘솔</div>
            </div>
          </div>

          <nav className="flex flex-1 flex-col gap-1 px-3 py-[14px]">
            {navigationItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-[10px] px-3 py-[11px] transition-colors duration-[var(--duration-fast)] ${
                    isActive
                      ? "bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-[var(--primary)]"
                      : "text-[var(--ink-muted)] hover:bg-[var(--surface-sunken)] hover:text-[var(--ink)]"
                  }`
                }
                end={item.path === "/"}
                key={item.label}
                to={item.path}
              >
                <NavigationIcon name={item.icon} />
                <span className="font-medium text-[15px]">{item.label}</span>
                {item.badge === null ? null : (
                  <span className="ml-auto rounded-full bg-[var(--coupon-time-bg)] px-[7px] py-0.5 font-[var(--font-mono)] font-semibold text-[11px] text-[var(--warning)]">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="border-[var(--border)] border-t px-5 py-4">
            <div className="text-[12px] text-[var(--ink-muted)]">
              유성구 · 온천2동 외 <span className="font-[var(--font-mono)]">11</span>개 동
            </div>
            <div className="mt-1 text-[11px] text-[var(--ink-faint)]">
              2026 상반기 상권 활성화 사업
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-16 flex-none items-center justify-between border-[var(--border)] border-b bg-[var(--surface)] px-5 lg:px-8">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2.5">
              <span className="font-bold text-[15px] text-[var(--ink)]">로컬 상권 쿠폰 관리자</span>
              <span className="text-[13px] text-[var(--ink-faint)]">유성구 지역경제과</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                aria-label="알림"
                className="hidden size-9 items-center justify-center rounded-full bg-[var(--surface-sunken)] text-[var(--ink-muted)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--ink)] sm:flex"
                type="button"
              >
                <BellIcon />
              </button>
              <div className="hidden h-6 w-px bg-[var(--border)] sm:block" />
              <div className="flex size-[34px] flex-none items-center justify-center rounded-full bg-[var(--primary)] font-bold text-[14px] text-[var(--primary-fg)]">
                {staffInitial}
              </div>
              <div className="hidden leading-[1.3] sm:block">
                <div className="font-semibold text-[14px] text-[var(--ink)]">{staffName}</div>
                <div className="text-[12px] text-[var(--ink-faint)]">유성구청 직원</div>
              </div>
              <ChevronDownIcon />
            </div>
          </header>

          <main className="min-h-0 flex-1 overflow-auto bg-[var(--bg)] p-5 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  )
}

type NavigationIconName = (typeof navigationItems)[number]["icon"]

function NavigationIcon({ name }: { readonly name: NavigationIconName }) {
  if (name === "dashboard") {
    return (
      <svg
        aria-hidden="true"
        className="size-[19px] flex-none"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <rect height="9" rx="1" width="7" x="3" y="3" />
        <rect height="5" rx="1" width="7" x="14" y="3" />
        <rect height="9" rx="1" width="7" x="14" y="12" />
        <rect height="5" rx="1" width="7" x="3" y="16" />
      </svg>
    )
  }

  if (name === "receipt") {
    return (
      <svg
        aria-hidden="true"
        className="size-[19px] flex-none"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
        <path d="M16 8H8" />
        <path d="M16 12H8" />
      </svg>
    )
  }

  if (name === "store") {
    return (
      <svg
        aria-hidden="true"
        className="size-[19px] flex-none"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
        <path d="M2 7h20" />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      className="size-[19px] flex-none"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <rect height="14" rx="2" width="20" x="2" y="5" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  )
}

function TicketIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[19px]"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2" />
      <path d="M13 11v2" />
      <path d="M13 17v2" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-[19px]"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg
      aria-hidden="true"
      className="hidden size-4 flex-none text-[var(--ink-faint)] sm:block"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function AdminPageHeaderAction({ label }: { readonly label: string }) {
  return (
    <button
      className="w-fit rounded-[10px] bg-[var(--primary)] px-4 py-2.5 font-semibold text-[13px] text-[var(--primary-fg)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--primary-hover)]"
      type="button"
    >
      {label}
    </button>
  )
}
