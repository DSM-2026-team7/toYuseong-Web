import type { ReactNode } from "react"
import { NavLink } from "react-router-dom"

type AppShellProps = {
  readonly children: ReactNode
}

const navigationItems = [
  { label: "대시보드", badge: null, path: "/" },
  { label: "정산", badge: "3", path: "/settlements" },
  { label: "가맹점", badge: "5", path: "/merchants" },
  { label: "패스 관리", badge: null, path: "/passes" },
] as const

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-[var(--surface-sunken)] p-0 text-[var(--ink)] lg:p-10">
      <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] overflow-hidden border-[var(--border)] border-y bg-[var(--bg)] lg:h-[900px] lg:min-h-0 lg:rounded-2xl lg:border lg:shadow-[0_22px_48px_rgba(35,41,43,.13)]">
        <aside className="hidden w-[248px] flex-none flex-col border-[var(--border)] border-r bg-[var(--surface)] lg:flex">
          <div className="flex items-center gap-3 border-[var(--border)] border-b px-5 pt-[22px] pb-[18px]">
            <div className="flex size-[34px] flex-none items-center justify-center rounded-[9px] bg-[var(--primary)] font-bold text-[var(--primary-fg)]">
              유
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
                <span className="size-[7px] rounded-[2px] bg-current" />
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
            <div className="flex items-center gap-2.5">
              <div className="flex size-[34px] flex-none items-center justify-center rounded-full bg-[var(--primary)] font-bold text-[14px] text-[var(--primary-fg)]">
                김
              </div>
              <div className="hidden leading-[1.3] sm:block">
                <div className="font-semibold text-[14px] text-[var(--ink)]">김주무관</div>
                <div className="text-[12px] text-[var(--ink-faint)]">유성구청 직원</div>
              </div>
            </div>
          </header>

          <main className="min-h-0 flex-1 overflow-auto bg-[var(--bg)] p-5 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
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
