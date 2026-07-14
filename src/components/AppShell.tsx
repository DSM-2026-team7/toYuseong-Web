import type { ReactNode } from "react"

type AppShellProps = {
  readonly children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-[var(--surface-page)] text-[var(--text-primary)]">
      <header className="border-[var(--border-subtle)] border-b bg-[var(--surface-card)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="font-semibold text-[var(--brand-primary)] text-sm">toYuseong Web</p>
            <h1 className="mt-2 font-bold text-2xl tracking-tight md:text-3xl">
              <span className="block sm:inline">유성구청 관리자</span>
              <span className="hidden sm:inline"> </span>
              <span className="block sm:inline">대시보드</span>
            </h1>
          </div>
          <span className="w-fit rounded-full bg-[var(--status-ready-bg)] px-4 py-2 font-semibold text-[var(--status-ready-text)] text-sm">
            기본 세팅 완료
          </span>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-8 md:px-8">{children}</main>
    </div>
  )
}
