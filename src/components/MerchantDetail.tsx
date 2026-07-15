import type { ApplicationDetail, ApplicationListItem, ApplicationStatus } from "../types/admin"
import { DetailCard, DetailField, RowActionButton, StatusPill } from "./AdminUi"

const applicationStatusLabel: Record<ApplicationStatus, string> = {
  approved: "승인 완료",
  pending: "심사 대기",
  rejected: "반려",
}

const applicationStatusTone: Record<ApplicationStatus, "error" | "success" | "warning"> = {
  approved: "success",
  pending: "warning",
  rejected: "error",
}

type MerchantDetailProps = {
  readonly application: ApplicationListItem | null
  readonly detail: ApplicationDetail | undefined
  readonly loading: boolean
  readonly onApprove: (applicationId: number) => void
  readonly onReject: () => void
}

export function MerchantDetail({
  application,
  detail,
  loading,
  onApprove,
  onReject,
}: MerchantDetailProps) {
  if (application === null) {
    return (
      <DetailCard>
        <div className="py-10 text-center text-[14px] text-[var(--ink-muted)]">
          선택할 신청이 없습니다.
        </div>
      </DetailCard>
    )
  }

  const reviewed = application.status !== "pending"

  return (
    <DetailCard>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.08em]">
            상세 심사
          </div>
          <h2 className="mt-1 mb-0 font-bold text-[18px] text-[var(--ink)]">{application.name}</h2>
        </div>
        <StatusPill tone={applicationStatusTone[application.status]}>
          {applicationStatusLabel[application.status]}
        </StatusPill>
      </div>
      {loading ? (
        <div className="text-[14px] text-[var(--ink-muted)]">상세 정보를 불러오는 중입니다.</div>
      ) : null}
      <DetailField label="신청자" value={detail?.applicant_name ?? application.applicant_name} />
      <DetailField label="주소" value={detail?.address ?? "-"} />
      <DetailField label="지역" value={detail?.region ?? application.region} />
      <DetailField label="사업자등록번호" value={detail?.business_number ?? "-"} />
      <DetailField label="연락처" value={detail?.phone ?? "-"} />
      {detail?.reject_reason === null || detail?.reject_reason === undefined ? null : (
        <DetailField label="반려 사유" value={detail.reject_reason} />
      )}
      <div className="mt-5 grid grid-cols-2 gap-2">
        <RowActionButton disabled={reviewed} onClick={() => onApprove(application.id)}>
          승인
        </RowActionButton>
        <RowActionButton disabled={reviewed} onClick={onReject} tone="danger">
          반려
        </RowActionButton>
      </div>
    </DetailCard>
  )
}
