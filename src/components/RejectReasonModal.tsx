import type { FormEvent } from "react"

type RejectReasonModalProps = {
  readonly error: string
  readonly loading: boolean
  readonly onClose: () => void
  readonly onReasonChange: (reason: string) => void
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void
  readonly reason: string
  readonly storeName: string
}

export function RejectReasonModal({
  error,
  loading,
  onClose,
  onReasonChange,
  onSubmit,
  reason,
  storeName,
}: RejectReasonModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(35,41,43,.45)] p-6">
      <form
        className="w-full max-w-[420px] rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--elevation-float)]"
        onSubmit={onSubmit}
      >
        <div className="font-[var(--font-cond)] text-[11px] font-semibold uppercase tracking-[.08em] text-[var(--ink-faint)]">
          Reject reason
        </div>
        <h2 className="mt-1 mb-2 text-[19px] font-bold text-[var(--ink)]">{storeName} 반려</h2>
        <p className="mt-0 mb-4 text-[13px] leading-5 text-[var(--ink-muted)]">
          사장님이 정보를 수정해 재신청할 수 있도록 반려 사유를 남겨주세요.
        </p>
        <label>
          <span className="mb-1.5 block text-[13px] font-semibold text-[var(--ink)]">
            반려 사유
          </span>
          <textarea
            className="min-h-28 w-full resize-none rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-[14px] text-[var(--ink)] outline-none focus:border-[var(--primary)]"
            onChange={(event) => onReasonChange(event.currentTarget.value)}
            value={reason}
          />
        </label>
        {error === "" ? null : (
          <div className="mt-2 text-[12px] font-medium text-[var(--error)]">{error}</div>
        )}
        <div className="mt-5 flex justify-end gap-2">
          <button
            className="rounded-[10px] border border-[var(--border)] px-4 py-2.5 text-[13px] font-semibold text-[var(--ink-muted)]"
            onClick={onClose}
            type="button"
          >
            취소
          </button>
          <button
            className="rounded-[10px] bg-[var(--error)] px-4 py-2.5 text-[13px] font-semibold text-[var(--surface)] disabled:cursor-not-allowed disabled:opacity-50"
            disabled={loading}
            type="submit"
          >
            {loading ? "처리 중" : "반려 처리"}
          </button>
        </div>
      </form>
    </div>
  )
}
