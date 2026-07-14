import { Link } from "react-router-dom"
import { PageHeader, StatusPill, TableHeadCell, TableShell } from "../components/AdminUi"
import { AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { formatNumber, formatWon } from "../lib/formatters"
import { useAdminStore } from "../stores/adminStore"
import { useSessionStore } from "../stores/sessionStore"

export function DashboardPage() {
  useDocumentTitle("toYuseong 관리자")
  const staffName = useSessionStore((state) => state.staffName)
  const merchants = useAdminStore((state) => state.merchants)
  const settlements = useAdminStore((state) => state.settlements)
  const passes = useAdminStore((state) => state.passes)
  const pendingMerchantCount = merchants.filter(
    (merchant) => merchant.status === "심사 대기",
  ).length
  const activeMerchantCount = merchants.filter((merchant) => merchant.status === "승인 완료").length
  const pendingSettlementCount = settlements.filter(
    (settlement) => settlement.status === "승인 대기",
  ).length
  const payoutAmount = settlements
    .filter((settlement) => settlement.status !== "지급 완료" && settlement.status !== "반려")
    .reduce((sum, settlement) => sum + settlement.payout, 0)
  const issuedPassCount = passes.reduce((sum, pass) => sum + pass.issued, 0)
  const usedPassCount = passes.reduce((sum, pass) => sum + pass.used, 0)
  const activityRows = [
    {
      time: "현재",
      type: "정산",
      store: "정산 요청",
      description: `${pendingSettlementCount}건 승인 대기`,
      status: pendingSettlementCount > 0 ? "처리 필요" : "완료",
    },
    {
      time: "현재",
      type: "심사",
      store: "가맹점 신청",
      description: `${pendingMerchantCount}곳 심사 대기`,
      status: pendingMerchantCount > 0 ? "처리 필요" : "완료",
    },
    {
      time: "현재",
      type: "패스",
      store: "전체 패스",
      description: `${formatNumber(issuedPassCount)}장 발급 · ${formatNumber(usedPassCount)}건 사용`,
      status: "운영 중",
    },
  ] as const

  return (
    <AppShell>
      <PageHeader
        action={
          <span className="w-fit rounded-full border border-[var(--border)] px-[13px] py-1.5 font-[var(--font-mono)] text-[12px] text-[var(--ink-muted)]">
            2026.07.14 기준
          </span>
        }
        description={`${staffName} 기준으로 유성구 전체 상권 쿠폰 운영 현황을 확인합니다.`}
        eyebrow="Admin · 유성구청"
        title="대시보드"
      />

      <section className="mb-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          caption="mock 패스 발급 합계"
          label="총 발급 패스"
          value={formatNumber(issuedPassCount)}
        />
        <SummaryCard caption="패스 사용 합계" label="총 사용" value={formatNumber(usedPassCount)} />
        <SummaryCard
          caption={`심사 대기 ${pendingMerchantCount}곳`}
          label="활성 가맹점"
          value={`${activeMerchantCount}`}
        />
        <SummaryCard
          caption={`승인 대기 ${pendingSettlementCount}건`}
          isAccent
          label="보전 예정 정산액"
          value={formatWon(payoutAmount)}
        />
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="m-0 font-bold text-[16px] text-[var(--ink)]">현재 처리 현황</h2>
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
            </tr>
          </thead>
          <tbody>
            {activityRows.map((row) => (
              <tr className="border-[var(--border)] border-t" key={`${row.type}-${row.store}`}>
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
                <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">
                  {row.description}
                </td>
                <td className="px-5 py-[13px]">
                  <StatusPill tone={row.status === "완료" ? "success" : "warning"}>
                    {row.status}
                  </StatusPill>
                </td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      </section>
    </AppShell>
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
