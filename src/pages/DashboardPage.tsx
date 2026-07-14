import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { PageHeader, StatusPill, TableHeadCell, TableShell } from "../components/AdminUi"
import { AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { getDashboard } from "../lib/adminApi"
import { formatDateTime, formatNumber, formatWon } from "../lib/formatters"
import { useSessionStore } from "../stores/sessionStore"
import type { DashboardResponse, RecentActivity } from "../types/admin"

export function DashboardPage() {
  useDocumentTitle("toYuseong 관리자")
  const staffName = useSessionStore((state) => state.staffName)
  const { data, error, isLoading } = useQuery({
    queryFn: getDashboard,
    queryKey: ["admin", "dashboard"],
  })

  return (
    <AppShell>
      <PageHeader
        action={
          <span className="w-fit rounded-full border border-[var(--border)] px-[13px] py-1.5 font-[var(--font-mono)] text-[12px] text-[var(--ink-muted)]">
            실시간 API
          </span>
        }
        description={`${staffName} 기준으로 유성구 전체 상권 쿠폰 운영 현황을 확인합니다.`}
        eyebrow="Admin · 유성구청"
        title="대시보드"
      />

      {isLoading ? <DashboardState message="대시보드를 불러오는 중입니다." /> : null}
      {error instanceof Error ? <DashboardState message={error.message} tone="error" /> : null}
      {data === undefined ? null : <DashboardContent data={data} />}
    </AppShell>
  )
}

function DashboardContent({ data }: { readonly data: DashboardResponse }) {
  return (
    <>
      <section className="mb-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          caption="총 발급된 쿠폰 수"
          label="총 발급 쿠폰"
          value={formatNumber(data.stats.total_coupons_issued)}
        />
        <SummaryCard
          caption="사용된 쿠폰 수"
          label="총 사용"
          value={formatNumber(data.stats.total_coupons_used)}
        />
        <SummaryCard
          caption={`심사 대기 ${data.pending_applications}곳`}
          label="활성 가맹점"
          value={`${data.stats.registered_stores}`}
        />
        <SummaryCard
          caption={`심사 완료 ${data.total_applications_reviewed}건`}
          isAccent
          label="보전 예상 금액"
          value={formatWon(data.stats.estimated_subsidy)}
        />
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="m-0 font-bold text-[16px] text-[var(--ink)]">최근 활동</h2>
          <Link className="font-semibold text-[13px]" to="/settlements">
            정산 보기
          </Link>
        </div>

        <TableShell>
          <thead className="bg-[var(--surface-sunken)]">
            <tr>
              <TableHeadCell>시각</TableHeadCell>
              <TableHeadCell>유형</TableHeadCell>
              <TableHeadCell>대상</TableHeadCell>
              <TableHeadCell>내용</TableHeadCell>
              <TableHeadCell>상태</TableHeadCell>
              <TableHeadCell>비고</TableHeadCell>
            </tr>
          </thead>
          <tbody>
            {data.recent_activities.map((activity) => (
              <ActivityRow
                activity={activity}
                key={`${activity.timestamp}-${activity.store_name}`}
              />
            ))}
          </tbody>
        </TableShell>
      </section>
    </>
  )
}

function ActivityRow({ activity }: { readonly activity: RecentActivity }) {
  return (
    <tr className="border-[var(--border)] border-t">
      <td className="whitespace-nowrap px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
        {formatDateTime(activity.timestamp)}
      </td>
      <td className="px-5 py-[13px]">
        <span className="rounded-md bg-[var(--coupon-pass-bg)] px-2 py-[3px] font-[var(--font-cond)] font-semibold text-[11px] text-[var(--coupon-pass)] uppercase tracking-[.06em]">
          {activity.type_label}
        </span>
      </td>
      <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
        {activity.store_name ?? "-"}
      </td>
      <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">{activity.content}</td>
      <td className="px-5 py-[13px]">
        <StatusPill tone={activity.status === "완료" ? "success" : "warning"}>
          {activity.status}
        </StatusPill>
      </td>
      <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
        {activity.note ?? "-"}
      </td>
    </tr>
  )
}

function DashboardState({
  message,
  tone = "neutral",
}: {
  readonly message: string
  readonly tone?: "neutral" | "error"
}) {
  return (
    <div
      className={`rounded-[var(--radius-card)] border p-5 text-[14px] ${
        tone === "error"
          ? "border-[var(--error-bg)] bg-[var(--error-bg)] text-[var(--error)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]"
      }`}
    >
      {message}
    </div>
  )
}

function SummaryCard({
  caption,
  isAccent = false,
  label,
  value,
}: {
  readonly caption: string
  readonly isAccent?: boolean
  readonly label: string
  readonly value: string
}) {
  return (
    <article className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex items-center gap-1.5 text-[13px] text-[var(--ink-muted)]">
        {isAccent ? <span className="size-[7px] rounded-[2px] bg-[var(--accent)]" /> : null}
        <span>{label}</span>
      </div>
      <div
        className={`mt-2 font-[var(--font-mono)] font-medium text-[30px] tracking-[-.01em] ${
          isAccent ? "text-[var(--accent)]" : "text-[var(--ink)]"
        }`}
      >
        {value}
      </div>
      <div className="mt-2 text-[12px] text-[var(--ink-faint)]">{caption}</div>
    </article>
  )
}
