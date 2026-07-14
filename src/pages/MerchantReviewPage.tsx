import { useMemo, useState } from "react"
import {
  DetailCard,
  DetailField,
  PageHeader,
  RowActionButton,
  StatCard,
  StatusPill,
  TabButton,
  TableHeadCell,
  TableShell,
} from "../components/AdminUi"
import { AdminPageHeaderAction, AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { useAdminStore } from "../stores/adminStore"
import type { MerchantReview, MerchantStatus, StatusTone } from "../types/admin"

type MerchantFilter = "all" | "pending" | "approved" | "rejected"

const merchantStatusTone: Record<MerchantStatus, StatusTone> = {
  "심사 대기": "warning",
  "보완 요청": "accent",
  "승인 완료": "success",
  반려: "error",
}

const merchantFilters: readonly { readonly key: MerchantFilter; readonly label: string }[] = [
  { key: "all", label: "전체" },
  { key: "pending", label: "대기" },
  { key: "approved", label: "승인" },
  { key: "rejected", label: "반려" },
] as const

export function MerchantReviewPage() {
  useDocumentTitle("가맹점 심사 · toYuseong 관리자")
  const merchants = useAdminStore((state) => state.merchants)
  const approveMerchant = useAdminStore((state) => state.approveMerchant)
  const requestMerchantRevision = useAdminStore((state) => state.requestMerchantRevision)
  const rejectMerchant = useAdminStore((state) => state.rejectMerchant)
  const [filter, setFilter] = useState<MerchantFilter>("all")
  const [selectedId, setSelectedId] = useState<string>(merchants[0]?.id ?? "")
  const pendingCount = merchants.filter((merchant) => merchant.status === "심사 대기").length
  const approvedCount = merchants.filter((merchant) => merchant.status === "승인 완료").length
  const revisionCount = merchants.filter((merchant) => merchant.status === "보완 요청").length
  const filteredMerchants = useMemo(
    () => merchants.filter((merchant) => shouldShowMerchant(merchant, filter)),
    [filter, merchants],
  )
  const selectedMerchant =
    merchants.find((merchant) => merchant.id === selectedId) ?? filteredMerchants[0] ?? null

  return (
    <AppShell>
      <PageHeader
        action={<AdminPageHeaderAction label={`신규 신청 ${pendingCount}건`} />}
        description="유성구 지역 상권 쿠폰에 참여할 가맹점 신청을 검토합니다."
        eyebrow="Merchant Review"
        title="가맹점 심사"
      />

      <section className="mb-7 grid gap-4 md:grid-cols-3">
        <StatCard
          caption="승인/보완/반려 처리 가능"
          label="심사 대기"
          tone="warning"
          value={`${pendingCount}곳`}
        />
        <StatCard
          caption="현재 승인된 신청"
          label="승인 완료"
          tone="success"
          value={`${approvedCount}곳`}
        />
        <StatCard
          caption="서류 미비 중심"
          label="보완 요청"
          tone="accent"
          value={`${revisionCount}곳`}
        />
      </section>

      <div className="mb-4 flex flex-wrap gap-2">
        {merchantFilters.map((item) => (
          <TabButton
            active={filter === item.key}
            key={item.key}
            onClick={() => setFilter(item.key)}
          >
            {item.label}
          </TabButton>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <TableShell>
          <thead className="bg-[var(--surface-sunken)]">
            <tr>
              <TableHeadCell>가맹점</TableHeadCell>
              <TableHeadCell>대표자</TableHeadCell>
              <TableHeadCell>행정동</TableHeadCell>
              <TableHeadCell>접수</TableHeadCell>
              <TableHeadCell>상태</TableHeadCell>
              <TableHeadCell>처리</TableHeadCell>
            </tr>
          </thead>
          <tbody>
            {filteredMerchants.map((merchant) => {
              const isApproved = merchant.status === "승인 완료"
              const isRejected = merchant.status === "반려"

              return (
                <tr
                  className={`border-[var(--border)] border-t ${selectedMerchant?.id === merchant.id ? "bg-[color-mix(in_srgb,var(--primary)_7%,transparent)]" : ""}`}
                  key={merchant.id}
                  onClick={() => setSelectedId(merchant.id)}
                >
                  <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
                    {merchant.name}
                  </td>
                  <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">
                    {merchant.owner}
                  </td>
                  <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">
                    {merchant.area}
                  </td>
                  <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
                    {merchant.submittedAt}
                  </td>
                  <td className="px-5 py-[13px]">
                    <StatusPill tone={merchantStatusTone[merchant.status]}>
                      {merchant.status}
                    </StatusPill>
                  </td>
                  <td className="px-5 py-[13px]">
                    <div className="flex flex-wrap gap-2">
                      <RowActionButton
                        disabled={isApproved}
                        onClick={() => approveMerchant(merchant.id)}
                      >
                        승인
                      </RowActionButton>
                      <RowActionButton
                        disabled={isApproved || isRejected}
                        onClick={() => requestMerchantRevision(merchant.id)}
                      >
                        보완
                      </RowActionButton>
                      <RowActionButton
                        disabled={isApproved || isRejected}
                        onClick={() => rejectMerchant(merchant.id)}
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

        <MerchantDetail
          merchant={selectedMerchant}
          onApprove={approveMerchant}
          onReject={rejectMerchant}
          onRevision={requestMerchantRevision}
        />
      </div>
    </AppShell>
  )
}

function shouldShowMerchant(merchant: MerchantReview, filter: MerchantFilter): boolean {
  if (filter === "pending") {
    return merchant.status === "심사 대기" || merchant.status === "보완 요청"
  }
  if (filter === "approved") {
    return merchant.status === "승인 완료"
  }
  if (filter === "rejected") {
    return merchant.status === "반려"
  }
  return true
}

function MerchantDetail({
  merchant,
  onApprove,
  onReject,
  onRevision,
}: {
  readonly merchant: MerchantReview | null
  readonly onApprove: (merchantId: string) => void
  readonly onReject: (merchantId: string) => void
  readonly onRevision: (merchantId: string) => void
}) {
  if (merchant === null) {
    return (
      <DetailCard>
        <div className="py-10 text-center text-[14px] text-[var(--ink-muted)]">
          선택할 신청이 없습니다.
        </div>
      </DetailCard>
    )
  }

  const isApproved = merchant.status === "승인 완료"
  const isRejected = merchant.status === "반려"

  return (
    <DetailCard>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.08em]">
            상세 심사
          </div>
          <h2 className="mt-1 mb-0 font-bold text-[18px] text-[var(--ink)]">{merchant.name}</h2>
        </div>
        <StatusPill tone={merchantStatusTone[merchant.status]}>{merchant.status}</StatusPill>
      </div>
      <DetailField label="대표자" value={merchant.owner} />
      <DetailField label="행정동" value={merchant.area} />
      <DetailField label="접수 시각" value={merchant.submittedAt} />
      <DetailField label="제출 서류" value={merchant.documents} />
      <div className="mt-5 grid grid-cols-3 gap-2">
        <RowActionButton disabled={isApproved} onClick={() => onApprove(merchant.id)}>
          승인
        </RowActionButton>
        <RowActionButton
          disabled={isApproved || isRejected}
          onClick={() => onRevision(merchant.id)}
        >
          보완
        </RowActionButton>
        <RowActionButton
          disabled={isApproved || isRejected}
          onClick={() => onReject(merchant.id)}
          tone="danger"
        >
          반려
        </RowActionButton>
      </div>
    </DetailCard>
  )
}
