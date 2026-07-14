import { formatDateTime, formatNumber, formatWon } from "../lib/formatters"
import type {
  SettlementDetail,
  SettlementStatus,
  SettlementStore,
  StatusTone,
} from "../types/admin"
import { DetailCard, DetailField, StatusPill } from "./AdminUi"

const settlementStatusLabel: Record<SettlementStatus, string> = {
  completed: "지급 완료",
  pending: "정산 대기",
}

const settlementStatusTone: Record<SettlementStatus, StatusTone> = {
  completed: "success",
  pending: "warning",
}

type SettlementDrilldownProps = {
  readonly detail: SettlementDetail | undefined
  readonly loading: boolean
  readonly store: SettlementStore | null
}

export function SettlementDrilldown({ detail, loading, store }: SettlementDrilldownProps) {
  if (store === null) {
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
          <h2 className="mt-1 mb-0 font-bold text-[18px] text-[var(--ink)]">{store.store_name}</h2>
        </div>
        <StatusPill tone={settlementStatusTone[store.status]}>
          {settlementStatusLabel[store.status]}
        </StatusPill>
      </div>
      {loading ? (
        <div className="text-[14px] text-[var(--ink-muted)]">거래 내역을 불러오는 중입니다.</div>
      ) : null}
      <DetailField
        label="패스 사용 건수"
        value={`${formatNumber(detail?.transaction_count ?? store.transaction_count)}건`}
      />
      <DetailField
        label="구청 보전 지급액"
        value={formatWon(detail?.total_subsidy ?? store.subsidy_amount)}
      />
      <div className="mt-4 border-[var(--border)] border-t pt-4">
        <div className="mb-2 font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.08em]">
          Transactions
        </div>
        <div className="flex flex-col gap-2">
          {(detail?.transactions ?? []).map((transaction) => (
            <div
              className="rounded-[10px] bg-[var(--surface-sunken)] p-3"
              key={transaction.timestamp}
            >
              <div className="flex justify-between gap-3 text-[13px]">
                <span className="font-semibold text-[var(--ink)]">{transaction.user_name}</span>
                <span className="font-[var(--font-mono)] text-[var(--accent)]">
                  {formatWon(transaction.discount_amount)}
                </span>
              </div>
              <div className="mt-1 text-[12px] text-[var(--ink-muted)]">
                {formatDateTime(transaction.timestamp)} · 결제{" "}
                {formatWon(transaction.payment_amount)} · {transaction.discount_rate}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </DetailCard>
  )
}
