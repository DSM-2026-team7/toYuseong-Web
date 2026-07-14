import { AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { useSessionStore } from "../stores/sessionStore"

const summaryCards = [
  { label: "총 발급 쿠폰", value: "12,480", unit: "장", caption: "이번 달 +1,240장" },
  { label: "총 사용", value: "8,934", unit: "건", caption: "사용률 71.6%" },
  { label: "활성 가맹점", value: "142", unit: "곳", caption: "심사 대기 5곳" },
  { label: "보전 예정 정산액", value: "4,820,000", unit: "원", caption: "승인 대기 3건" },
] as const

const activityRows = [
  {
    time: "07/14 14:02",
    type: "정산",
    store: "동네커피 유성점",
    description: "7월 1주차 정산 요청",
    status: "승인 대기",
  },
  {
    time: "07/14 11:20",
    type: "심사",
    store: "봉명 김밥천국",
    description: "신규 가맹점 등록",
    status: "심사 대기",
  },
  {
    time: "07/14 09:41",
    type: "발급",
    store: "우리분식",
    description: "10% 할인 쿠폰 100장 발급",
    status: "완료",
  },
] as const

export function DashboardPage() {
  useDocumentTitle("toYuseong 관리자")
  const staffName = useSessionStore((state) => state.staffName)

  return (
    <AppShell>
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-1 font-[var(--font-cond)] font-semibold text-[12px] text-[var(--primary)] uppercase tracking-[.1em]">
            Admin · 유성구청
          </p>
          <h1 className="m-0 font-bold text-[24px] text-[var(--ink)] leading-[1.3] tracking-[-.01em]">
            대시보드
          </h1>
          <p className="mt-1 text-[14px] text-[var(--ink-muted)]">
            {staffName} 기준으로 유성구 전체 상권 쿠폰 운영 현황을 확인합니다.
          </p>
        </div>
        <span className="w-fit rounded-full border border-[var(--border)] px-[13px] py-1.5 font-[var(--font-mono)] text-[12px] text-[var(--ink-muted)]">
          2026.07.14 기준
        </span>
      </div>

      <section className="mb-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const isSettlement = card.label === "보전 예정 정산액"

          return (
            <article
              className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-5"
              key={card.label}
            >
              <div className="flex items-center gap-1.5 text-[13px] text-[var(--ink-muted)]">
                {isSettlement ? (
                  <span className="size-[7px] rounded-[2px] bg-[var(--accent)]" />
                ) : null}
                <span>{card.label}</span>
              </div>
              <div
                className={`mt-2 font-[var(--font-mono)] font-medium text-[30px] tracking-[-.01em] ${
                  isSettlement ? "text-[var(--accent)]" : "text-[var(--ink)]"
                }`}
              >
                {card.value}
                <span className="ml-1 font-normal text-[15px] text-[var(--ink-faint)]">
                  {card.unit}
                </span>
              </div>
              <div className="mt-2 text-[12px] text-[var(--ink-faint)]">{card.caption}</div>
            </article>
          )
        })}
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="m-0 font-bold text-[16px] text-[var(--ink)]">최근 활동</h2>
          <a className="font-semibold text-[13px]" href="/">
            전체 보기
          </a>
        </div>

        <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)]">
          <table className="w-full border-collapse">
            <thead className="bg-[var(--surface-sunken)]">
              <tr>
                <th className="px-5 py-3 text-left font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.06em]">
                  시각
                </th>
                <th className="px-5 py-3 text-left font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.06em]">
                  유형
                </th>
                <th className="px-5 py-3 text-left font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.06em]">
                  가맹점
                </th>
                <th className="hidden px-5 py-3 text-left font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.06em] lg:table-cell">
                  내용
                </th>
                <th className="px-5 py-3 text-left font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.06em]">
                  상태
                </th>
              </tr>
            </thead>
            <tbody>
              {activityRows.map((row) => (
                <tr className="border-[var(--border)] border-t" key={`${row.time}-${row.store}`}>
                  <td className="whitespace-nowrap px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
                    {row.time}
                  </td>
                  <td className="px-5 py-[13px]">
                    <span className="rounded-md bg-[var(--coupon-pass-bg)] px-2 py-[3px] font-[var(--font-cond)] font-semibold text-[11px] text-[var(--coupon-pass)] uppercase tracking-[.06em]">
                      {row.type}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
                    {row.store}
                  </td>
                  <td className="hidden px-5 py-[13px] text-[14px] text-[var(--ink-muted)] lg:table-cell">
                    {row.description}
                  </td>
                  <td className="px-5 py-[13px]">
                    <span className="whitespace-nowrap rounded-full bg-[var(--coupon-time-bg)] px-2.5 py-[3px] font-semibold text-[12px] text-[var(--warning)]">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  )
}
