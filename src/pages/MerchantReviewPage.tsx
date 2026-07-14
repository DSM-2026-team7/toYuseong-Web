import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import {
  PageHeader,
  RowActionButton,
  StatCard,
  StatusPill,
  TabButton,
  TableHeadCell,
  TableShell,
} from "../components/AdminUi"
import { AdminPageHeaderAction, AppShell } from "../components/AppShell"
import { MerchantDetail } from "../components/MerchantDetail"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import {
  approveApplication,
  getApplicationDetail,
  getApplications,
  rejectApplication,
} from "../lib/adminApi"
import { formatDateTime } from "../lib/formatters"
import type {
  ApplicationFilter,
  ApplicationListItem,
  ApplicationStatus,
  StatusTone,
} from "../types/admin"

const applicationStatusLabel: Record<ApplicationStatus, string> = {
  approved: "승인 완료",
  pending: "심사 대기",
  rejected: "반려",
}

const applicationStatusTone: Record<ApplicationStatus, StatusTone> = {
  approved: "success",
  pending: "warning",
  rejected: "error",
}

const applicationFilters: readonly { readonly key: ApplicationFilter; readonly label: string }[] = [
  { key: "all", label: "전체" },
  { key: "pending", label: "대기" },
  { key: "approved", label: "승인" },
  { key: "rejected", label: "반려" },
] as const

const defaultRejectReason = "사업자등록증 확인 결과와 신청 내용이 일치하지 않아요."

export function MerchantReviewPage() {
  useDocumentTitle("가맹점 심사 · toYuseong 관리자")
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState<ApplicationFilter>("pending")
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const applicationsQuery = useQuery({
    queryFn: () => getApplications(filter),
    queryKey: ["admin", "applications", filter],
  })
  const applications = applicationsQuery.data?.applications ?? []
  const counts = applicationsQuery.data?.counts
  const selectedApplication =
    applications.find((application) => application.id === selectedId) ?? null
  const detailQuery = useQuery({
    enabled: selectedId !== null,
    queryFn: () => getApplicationDetail(selectedId ?? 0),
    queryKey: ["admin", "applications", "detail", selectedId],
  })
  const approveMutation = useMutation({
    mutationFn: approveApplication,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "applications"] }),
  })
  const rejectMutation = useMutation({
    mutationFn: (applicationId: number) => rejectApplication(applicationId, defaultRejectReason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "applications"] }),
  })

  useEffect(() => {
    if (selectedId === null && applications[0] !== undefined) {
      setSelectedId(applications[0].id)
    }
  }, [applications, selectedId])

  return (
    <AppShell>
      <PageHeader
        action={<AdminPageHeaderAction label={`신규 신청 ${counts?.pending ?? 0}건`} />}
        description="유성구 지역 상권 쿠폰에 참여할 가맹점 신청을 검토합니다."
        eyebrow="Merchant Review"
        title="가맹점 심사"
      />

      <section className="mb-7 grid gap-4 md:grid-cols-3">
        <StatCard
          caption="승인/반려 처리 가능"
          label="심사 대기"
          tone="warning"
          value={`${counts?.pending ?? 0}곳`}
        />
        <StatCard
          caption="현재 승인된 신청"
          label="승인 완료"
          tone="success"
          value={`${counts?.approved ?? 0}곳`}
        />
        <StatCard
          caption="반려 처리된 신청"
          label="반려"
          tone="error"
          value={`${counts?.rejected ?? 0}곳`}
        />
      </section>

      <div className="mb-4 flex flex-wrap gap-2">
        {applicationFilters.map((item) => (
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
              <TableHeadCell>신청자</TableHeadCell>
              <TableHeadCell>지역</TableHeadCell>
              <TableHeadCell>접수</TableHeadCell>
              <TableHeadCell>상태</TableHeadCell>
              <TableHeadCell>처리</TableHeadCell>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <ApplicationRow
                application={application}
                key={application.id}
                onApprove={approveMutation.mutate}
                onReject={rejectMutation.mutate}
                onSelect={setSelectedId}
                selected={selectedId === application.id}
              />
            ))}
          </tbody>
        </TableShell>

        <MerchantDetail
          application={selectedApplication}
          detail={detailQuery.data}
          loading={detailQuery.isLoading}
          onApprove={approveMutation.mutate}
          onReject={rejectMutation.mutate}
        />
      </div>
    </AppShell>
  )
}

function ApplicationRow({
  application,
  onApprove,
  onReject,
  onSelect,
  selected,
}: {
  readonly application: ApplicationListItem
  readonly onApprove: (applicationId: number) => void
  readonly onReject: (applicationId: number) => void
  readonly onSelect: (applicationId: number) => void
  readonly selected: boolean
}) {
  const reviewed = application.status !== "pending"

  return (
    <tr
      className={`border-[var(--border)] border-t ${selected ? "bg-[color-mix(in_srgb,var(--primary)_7%,transparent)]" : ""}`}
      onClick={() => onSelect(application.id)}
    >
      <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
        {application.name}
      </td>
      <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">
        {application.applicant_name}
      </td>
      <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">{application.region}</td>
      <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
        {formatDateTime(application.applied_at)}
      </td>
      <td className="px-5 py-[13px]">
        <StatusPill tone={applicationStatusTone[application.status]}>
          {applicationStatusLabel[application.status]}
        </StatusPill>
      </td>
      <td className="px-5 py-[13px]">
        <div className="flex flex-wrap gap-2">
          <RowActionButton disabled={reviewed} onClick={() => onApprove(application.id)}>
            승인
          </RowActionButton>
          <RowActionButton
            disabled={reviewed}
            onClick={() => onReject(application.id)}
            tone="danger"
          >
            반려
          </RowActionButton>
        </div>
      </td>
    </tr>
  )
}
