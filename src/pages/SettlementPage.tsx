import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import {
  PageHeader,
  PageState,
  RowActionButton,
  StatCard,
  StatusPill,
  TableHeadCell,
  TableShell,
} from "../components/AdminUi"
import { AppShell } from "../components/AppShell"
import { SettlementDrilldown } from "../components/SettlementDrilldown"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import {
  getSettlementDetail,
  getSettlements,
  processAllSettlements,
  processSettlement,
} from "../lib/adminApi"
import { formatNumber, formatWon } from "../lib/formatters"
import type { SettlementStatus, SettlementStore, StatusTone } from "../types/admin"

const settlementStatusLabel: Record<SettlementStatus, string> = {
  completed: "지급 완료",
  pending: "정산 대기",
}

const settlementStatusTone: Record<SettlementStatus, StatusTone> = {
  completed: "success",
  pending: "warning",
}

export function SettlementPage() {
  useDocumentTitle("정산 · toYuseong 관리자")
  const queryClient = useQueryClient()
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthValue)
  const [yearText, monthText] = selectedMonth.split("-")
  const year = Number(yearText)
  const month = Number(monthText)
  const [selectedStoreId, setSelectedStoreId] = useState<number | null>(null)
  const settlementsQuery = useQuery({
    queryFn: () => getSettlements({ month, year }),
    queryKey: ["admin", "settlements", year, month],
  })
  const stores = settlementsQuery.data?.stores ?? []
  const selectedStore = stores.find((store) => store.store_id === selectedStoreId) ?? null
  const detailQuery = useQuery({
    enabled: selectedStoreId !== null,
    queryFn: () => getSettlementDetail(selectedStoreId ?? 0, year, month),
    queryKey: ["admin", "settlements", "detail", selectedStoreId, year, month],
  })
  const processMutation = useMutation({
    mutationFn: (storeId: number) => processSettlement(storeId, year, month),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "settlements"] }),
  })
  const processAllMutation = useMutation({
    mutationFn: () => processAllSettlements(year, month),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "settlements"] }),
  })
  const pendingStores = stores.filter((store) => store.status === "pending")
  const changeMonth = (value: string) => {
    setSelectedMonth(value)
    setSelectedStoreId(null)
  }

  useEffect(() => {
    if (selectedStoreId === null && stores[0] !== undefined) {
      setSelectedStoreId(stores[0].store_id)
    }
  }, [selectedStoreId, stores])

  return (
    <AppShell>
      <PageHeader
        action={
          <button
            className="w-fit rounded-[10px] bg-[var(--primary)] px-4 py-2.5 text-[13px] font-semibold text-[var(--primary-fg)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            disabled={pendingStores.length === 0 || processAllMutation.isPending}
            onClick={() => processAllMutation.mutate()}
            type="button"
          >
            전체 지급 처리
          </button>
        }
        description="패스 사용 할인 차액 보전 정산을 검토하고 지급 상태를 관리합니다."
        eyebrow="Settlement"
        title="정산"
      />

      {settlementsQuery.data === undefined ? null : (
        <section className="mb-7 grid gap-4 md:grid-cols-3">
          <StatCard
            caption={`${year}.${String(month).padStart(2, "0")} 총 보전액`}
            label="총 보전액"
            tone="accent"
            value={formatWon(settlementsQuery.data.stats.total_subsidy)}
          />
          <StatCard
            caption="지급 처리 필요"
            label="정산 대기"
            tone="warning"
            value={formatWon(settlementsQuery.data.stats.pending_amount)}
          />
          <StatCard
            caption="지급 완료 합계"
            label="지급 완료"
            tone="success"
            value={formatWon(settlementsQuery.data.stats.completed_amount)}
          />
        </section>
      )}

      <div className="mb-4 flex flex-wrap gap-3 rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <label className="flex items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--surface-sunken)] px-3 py-2">
          <span className="font-[var(--font-cond)] text-[11px] font-semibold uppercase tracking-[.06em] text-[var(--ink-faint)]">
            기간
          </span>
          <input
            className="border-none bg-transparent font-[var(--font-mono)] text-[13px] font-semibold text-[var(--ink)] outline-none"
            onChange={(event) => changeMonth(event.currentTarget.value)}
            type="month"
            value={selectedMonth}
          />
        </label>
        <FilterChip label="가맹점" value="전체" />
        <FilterChip label="정산 대상" value="패스 사용 할인 차액" />
      </div>

      {settlementsQuery.isLoading ? <PageState>정산 목록을 불러오는 중입니다.</PageState> : null}
      {settlementsQuery.error instanceof Error ? (
        <PageState tone="error">{settlementsQuery.error.message}</PageState>
      ) : null}

      {settlementsQuery.data === undefined ? null : (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
          <TableShell>
            <thead className="bg-[var(--surface-sunken)]">
              <tr>
                <TableHeadCell>가맹점</TableHeadCell>
                <TableHeadCell>사용 건수</TableHeadCell>
                <TableHeadCell>보전액</TableHeadCell>
                <TableHeadCell>상태</TableHeadCell>
                <TableHeadCell>처리</TableHeadCell>
              </tr>
            </thead>
            <tbody>
              {stores.map((store) => (
                <SettlementRow
                  key={store.store_id}
                  onProcess={processMutation.mutate}
                  onSelect={setSelectedStoreId}
                  selected={selectedStoreId === store.store_id}
                  store={store}
                />
              ))}
            </tbody>
          </TableShell>

          <SettlementDrilldown
            detail={detailQuery.data}
            loading={detailQuery.isLoading}
            store={selectedStore}
          />
        </div>
      )}
    </AppShell>
  )
}

function getCurrentMonthValue(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`
}

function SettlementRow({
  onProcess,
  onSelect,
  selected,
  store,
}: {
  readonly onProcess: (storeId: number) => void
  readonly onSelect: (storeId: number) => void
  readonly selected: boolean
  readonly store: SettlementStore
}) {
  const completed = store.status === "completed"

  return (
    <tr
      className={`border-[var(--border)] border-t ${selected ? "bg-[color-mix(in_srgb,var(--primary)_7%,transparent)]" : ""}`}
      onClick={() => onSelect(store.store_id)}
    >
      <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
        {store.store_name}
      </td>
      <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
        {formatNumber(store.transaction_count)}건
      </td>
      <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--accent)]">
        {formatWon(store.subsidy_amount)}
      </td>
      <td className="px-5 py-[13px]">
        <StatusPill tone={settlementStatusTone[store.status]}>
          {settlementStatusLabel[store.status]}
        </StatusPill>
      </td>
      <td className="px-5 py-[13px]">
        <RowActionButton disabled={completed} onClick={() => onProcess(store.store_id)}>
          지급
        </RowActionButton>
      </td>
    </tr>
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
