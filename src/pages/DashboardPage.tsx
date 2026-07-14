import { AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { useSessionStore } from "../stores/sessionStore"

const foundations = [
  "Vite + React + TypeScript",
  "Tailwind CSS v4",
  "React Router",
  "TanStack Query",
  "Zustand",
  "ky API client",
  "Biome lint/format",
] as const

const nextAreas = ["상인 관리", "쿠폰 관리", "발급 및 사용 현황", "운영자 인증"] as const

export function DashboardPage() {
  useDocumentTitle("toYuseong 관리자")
  const staffName = useSessionStore((state) => state.staffName)

  return (
    <AppShell>
      <section className="grid gap-6 md:grid-cols-[1.7fr_1fr] md:gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-6">
        <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-sm">
          <p className="font-semibold text-[var(--brand-primary)] text-sm">Bootstrap status</p>
          <h2 className="mt-3 font-bold text-xl lg:text-2xl">
            관리자 웹 앱 기반 구성이 준비됐습니다.
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            현재 로그인 컨텍스트는 <strong>{staffName}</strong> 기준으로 초기화되어 있습니다. 실제
            인증과 API 스키마가 정해지면 이 구조 위에 화면을 붙이면 됩니다.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {foundations.map((item) => (
              <span
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-page)] px-3 py-1.5 font-medium text-sm"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <aside className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-sm">
          <h2 className="font-bold text-lg">다음 기능 후보</h2>
          <ul className="mt-4 space-y-3 text-[var(--text-muted)]">
            {nextAreas.map((area) => (
              <li className="flex items-center gap-3" key={area}>
                <span className="size-2 rounded-full bg-[var(--brand-primary)]" />
                {area}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </AppShell>
  )
}
