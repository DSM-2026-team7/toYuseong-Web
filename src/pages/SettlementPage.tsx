import { PageHeader, StatCard, StatusPill, TableHeadCell, TableShell } from "../components/AdminUi"
import { AdminPageHeaderAction, AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

const settlementRows = [
  {
    store: "동네커피 유성점",
    period: "07/01 - 07/07",
    coupons: "184",
    requested: "1,240,000원",
    payout: "1,116,000원",
    status: "승인 대기",
    tone: "warning",
  },
  {
    store: "우리분식",
    period: "07/01 - 07/07",
    coupons: "96",
    requested: "620,000원",
    payout: "558,000원",
    status: "검토 중",
    tone: "accent",
  },
  {
    store: "궁동 문구센터",
    period: "06/24 - 06/30",
    coupons: "52",
    requested: "318,000원",
    payout: "286,200원",
    status: "지급 완료",
    tone: "success",
  },
] as const

export function SettlementPage() {
  useDocumentTitle("정산 · toYuseong 관리자")

  return (
    <AppShell>
      <PageHeader
        action={<AdminPageHeaderAction label="승인 대기 3건" />}
        description="쿠폰 사용분 보전 정산 요청을 검토하고 지급 상태를 관리합니다."
        eyebrow="Settlement"
        title="정산"
      />

      <section className="mb-7 grid gap-4 md:grid-cols-3">
        <StatCard caption="이번 주 처리 대상" label="승인 대기" tone="warning" value="3건" />
        <StatCard
          caption="소상공인 보전 예정"
          label="지급 예정액"
          tone="accent"
          value="4,820,000원"
        />
        <StatCard caption="7월 누적" label="지급 완료" tone="success" value="12,440,000원" />
      </section>

      <TableShell>
        <thead className="bg-[var(--surface-sunken)]">
          <tr>
            <TableHeadCell>가맹점</TableHeadCell>
            <TableHeadCell>정산 기간</TableHeadCell>
            <TableHeadCell>사용 쿠폰</TableHeadCell>
            <TableHeadCell>요청 금액</TableHeadCell>
            <TableHeadCell>지급액</TableHeadCell>
            <TableHeadCell>상태</TableHeadCell>
          </tr>
        </thead>
        <tbody>
          {settlementRows.map((row) => (
            <tr className="border-[var(--border)] border-t" key={`${row.store}-${row.period}`}>
              <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
                {row.store}
              </td>
              <td className="whitespace-nowrap px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
                {row.period}
              </td>
              <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                {row.coupons}장
              </td>
              <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                {row.requested}
              </td>
              <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--accent)]">
                {row.payout}
              </td>
              <td className="px-5 py-[13px]">
                <StatusPill tone={row.tone}>{row.status}</StatusPill>
              </td>
            </tr>
          ))}
        </tbody>
      </TableShell>
    </AppShell>
  )
}
