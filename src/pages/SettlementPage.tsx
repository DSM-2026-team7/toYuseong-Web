import { useState } from "react"
import {
  DetailCard,
  DetailField,
  PageHeader,
  RowActionButton,
  StatCard,
  StatusPill,
  TableHeadCell,
  TableShell,
} from "../components/AdminUi"
import { AdminPageHeaderAction, AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { formatNumber, formatWon } from "../lib/formatters"
import { useAdminStore } from "../stores/adminStore"
import type { Settlement, SettlementStatus, StatusTone } from "../types/admin"

const settlementStatusTone: Record<SettlementStatus, StatusTone> = {
  "승인 대기": "warning",
  "검토 중": "accent",
  "지급 완료": "success",
  반려: "error",
}

export function SettlementPage() {
  useDocumentTitle("정산 · toYuseong 관리자")
  const settlements = useAdminStore((state) => state.settlements)
  const reviewSettlement = useAdminStore((state) => state.reviewSettlement)
  const markSettlementPaid = useAdminStore((state) => state.markSettlementPaid)
  const rejectSettlement = useAdminStore((state) => state.rejectSettlement)
  const [selectedId, setSelectedId] = useState<string>(settlements[0]?.id ?? "")
  const pendingCount = settlements.filter((settlement) => settlement.status === "승인 대기").length
  const payableAmount = settlements
    .filter((settlement) => settlement.status !== "지급 완료" && settlement.status !== "반려")
    .reduce((sum, settlement) => sum + settlement.payout, 0)
  const paidAmount = settlements
    .filter((settlement) => settlement.status === "지급 완료")
    .reduce((sum, settlement) => sum + settlement.payout, 0)
  const selectedSettlement = settlements.find((settlement) => settlement.id === selectedId) ?? null

  return (
    <AppShell>
      <PageHeader
        action={<AdminPageHeaderAction label={`승인 대기 ${pendingCount}건`} />}
        description="쿠폰 사용분 보전 정산 요청을 검토하고 지급 상태를 관리합니다."
        eyebrow="Settlement"
        title="정산"
      />

      <section className="mb-7 grid gap-4 md:grid-cols-3">
        <StatCard
          caption="검토/반려/지급 처리 가능"
          label="승인 대기"
          tone="warning"
          value={`${pendingCount}건`}
        />
        <StatCard
          caption="소상공인 보전 예정"
          label="지급 예정액"
          tone="accent"
          value={formatWon(payableAmount)}
        />
        <StatCard
          caption="현재 지급 완료 합계"
          label="지급 완료"
          tone="success"
          value={formatWon(paidAmount)}
        />
      </section>

      <div className="mb-4 flex flex-wrap gap-3 rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <FilterChip label="기간" value="2026.07.01 - 2026.07.07" />
        <FilterChip label="가맹점" value="전체" />
        <FilterChip label="정산 대상" value="패스 사용 할인 차액" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <TableShell>
          <thead className="bg-[var(--surface-sunken)]">
            <tr>
              <TableHeadCell>가맹점</TableHeadCell>
              <TableHeadCell>정산 기간</TableHeadCell>
              <TableHeadCell>사용 쿠폰</TableHeadCell>
              <TableHeadCell>요청 금액</TableHeadCell>
              <TableHeadCell>지급액</TableHeadCell>
              <TableHeadCell>상태</TableHeadCell>
              <TableHeadCell>처리</TableHeadCell>
            </tr>
          </thead>
          <tbody>
            {settlements.map((settlement) => {
              const isPaid = settlement.status === "지급 완료"
              const isRejected = settlement.status === "반려"
              const isReviewed = settlement.status === "검토 중"

              return (
                <tr
                  className={`border-[var(--border)] border-t ${selectedId === settlement.id ? "bg-[color-mix(in_srgb,var(--primary)_7%,transparent)]" : ""}`}
                  key={settlement.id}
                  onClick={() => setSelectedId(settlement.id)}
                >
                  <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
                    {settlement.store}
                  </td>
                  <td className="whitespace-nowrap px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
                    {settlement.period}
                  </td>
                  <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                    {formatNumber(settlement.coupons)}장
                  </td>
                  <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                    {formatWon(settlement.requested)}
                  </td>
                  <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--accent)]">
                    {formatWon(settlement.payout)}
                  </td>
                  <td className="px-5 py-[13px]">
                    <StatusPill tone={settlementStatusTone[settlement.status]}>
                      {settlement.status}
                    </StatusPill>
                  </td>
                  <td className="px-5 py-[13px]">
                    <div className="flex flex-wrap gap-2">
                      <RowActionButton
                        disabled={isReviewed || isPaid || isRejected}
                        onClick={() => reviewSettlement(settlement.id)}
                      >
                        검토
                      </RowActionButton>
                      <RowActionButton
                        disabled={isPaid || isRejected}
                        onClick={() => markSettlementPaid(settlement.id)}
                      >
                        지급
                      </RowActionButton>
                      <RowActionButton
                        disabled={isPaid || isRejected}
                        onClick={() => rejectSettlement(settlement.id)}
                        tone="danger"
                      >
                        반려
                      </RowActionButton>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </TableShell>

        <SettlementDrilldown settlement={selectedSettlement} />
      </div>
    </AppShell>
  )
}

function FilterChip({ label, value }: { readonly label: string; readonly value: string }) {
  return (
    <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-sunken)] px-3 py-2">
      <span className="mr-2 font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.06em]">
        {label}
      </span>
      <span className="font-semibold text-[13px] text-[var(--ink)]">{value}</span>
    </div>
  )
}

function SettlementDrilldown({ settlement }: { readonly settlement: Settlement | null }) {
  if (settlement === null) {
    return (
      <DetailCard>
        <div className="py-10 text-center text-[14px] text-[var(--ink-muted)]">
          정산 건을 선택하세요.
        </div>
      </DetailCard>
    )
  }

  return (
    <DetailCard>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.08em]">
            Drilldown
          </div>
          <h2 className="mt-1 mb-0 font-bold text-[18px] text-[var(--ink)]">{settlement.store}</h2>
        </div>
        <StatusPill tone={settlementStatusTone[settlement.status]}>{settlement.status}</StatusPill>
      </div>
      <DetailField label="정산 기간" value={settlement.period} />
      <DetailField label="패스 사용 건수" value={`${formatNumber(settlement.coupons)}건`} />
      <DetailField label="요청 금액" value={formatWon(settlement.requested)} />
      <DetailField label="구청 보전 지급액" value={formatWon(settlement.payout)} />
      <p className="mt-4 mb-0 text-[12px] leading-5 text-[var(--ink-faint)]">
        디자인 명세에는 개별 거래 드릴다운이 있으나, 거래 원장 필드는 아직 제공되지 않아 현재 정산
        행 요약만 표시합니다.
      </p>
    </DetailCard>
  )
}
