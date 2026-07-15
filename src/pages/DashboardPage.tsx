import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { PageHeader, PageState, StatusPill, TableHeadCell, TableShell } from "../components/AdminUi"
import { AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { getDashboard } from "../lib/adminApi"
import { formatDateTime, formatNumber } from "../lib/formatters"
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

      {isLoading ? <PageState>대시보드를 불러오는 중입니다.</PageState> : null}
      {error instanceof Error ? <PageState tone="error">{error.message}</PageState> : null}
      {data === undefined ? null : <DashboardContent data={data} />}
    </AppShell>
  )
}

function DashboardContent({ data }: { readonly data: DashboardResponse }) {
  return (
    <>
      <section className="mb-7 grid gap-4 xl:grid-cols-2">
        <DashboardWidget
          caption="매장 페이지로 이동"
          href="/merchants"
          icon="store"
          label="심사 대기 중인 매장"
          unit="곳"
          value={formatNumber(data.pending_applications)}
        />
        <DashboardWidget
          caption="정산 페이지로 이동"
          href="/settlements"
          icon="settlement"
          isAccent
          label="이번 달 정산 예정 총액"
          unit="원"
          value={formatNumber(data.stats.estimated_subsidy)}
        />
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="m-0 font-bold text-[16px] text-[var(--ink)]">최근 활동</h2>
          <div className="flex items-center gap-4 font-semibold text-[13px]">
            <Link to="/settlements">정산 승인 대기</Link>
            <Link to="/merchants">가맹점 심사 대기</Link>
          </div>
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

function DashboardWidget({
  caption,
  href,
  icon,
  isAccent = false,
  label,
  unit,
  value,
}: {
  readonly caption: string
  readonly href: string
  readonly icon: "settlement" | "store"
  readonly isAccent?: boolean
  readonly label: string
  readonly unit: string
  readonly value: string
}) {
  return (
    <Link
      className="group flex items-center gap-[18px] rounded-[14px] border border-[var(--border)] bg-[var(--surface)] px-6 py-[22px] text-[var(--ink)] transition-colors duration-[var(--duration-fast)] hover:border-[color-mix(in_srgb,var(--primary)_35%,var(--border))] hover:bg-[var(--surface)]"
      to={href}
    >
      <span
        className={`flex size-[52px] flex-none items-center justify-center rounded-[14px] ${
          isAccent
            ? "bg-[var(--accent-tint)] text-[var(--accent)]"
            : "bg-[var(--coupon-pass-bg)] text-[var(--coupon-pass)]"
        }`}
      >
        <DashboardWidgetIcon name={icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="mb-1 block text-[13px] font-medium text-[var(--ink-muted)]">{label}</span>
        <span
          className={`font-[var(--font-mono)] font-medium text-[32px] tracking-[-.01em] ${
            isAccent ? "text-[var(--accent)]" : "text-[var(--ink)]"
          }`}
        >
          {value}
          <span className="ml-1 text-[16px] font-normal text-[var(--ink-faint)]">{unit}</span>
        </span>
        <span className="mt-1 block text-[12px] text-[var(--ink-faint)]">{caption}</span>
      </span>
      <span className="text-[var(--ink-faint)] transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5">
        <ChevronRightIcon />
      </span>
    </Link>
  )
}

function DashboardWidgetIcon({ name }: { readonly name: "settlement" | "store" }) {
  if (name === "store") {
    return (
      <svg
        aria-hidden="true"
        className="size-[26px]"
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
      className="size-[26px]"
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

function ChevronRightIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
