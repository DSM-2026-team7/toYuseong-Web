import type { ChangeEvent, FormEvent } from "react"
import { useState } from "react"
import {
  PageHeader,
  RowActionButton,
  StatCard,
  StatusPill,
  TableHeadCell,
  TableShell,
} from "../components/AdminUi"
import { AdminPageHeaderAction, AppShell } from "../components/AppShell"
import {
  emptyPassForm,
  type PassFormState,
  PassPreview,
  PassProductForm,
} from "../components/PassProductForm"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { formatNumber } from "../lib/formatters"
import { useAdminStore } from "../stores/adminStore"
import type { PassStatus, StatusTone } from "../types/admin"

const passStatusTone: Record<PassStatus, StatusTone> = {
  "운영 중": "success",
  예약: "warning",
  종료: "neutral",
}

export function PassManagePage() {
  useDocumentTitle("패스 관리 · toYuseong 관리자")
  const passes = useAdminStore((state) => state.passes)
  const createPass = useAdminStore((state) => state.createPass)
  const closePass = useAdminStore((state) => state.closePass)
  const [passForm, setPassForm] = useState<PassFormState>(emptyPassForm)
  const activeCount = passes.filter((pass) => pass.status === "운영 중").length
  const issuedCount = passes.reduce((sum, pass) => sum + pass.issued, 0)
  const usedCount = passes.reduce((sum, pass) => sum + pass.used, 0)
  const canSubmit = isPassFormSubmittable(passForm)

  const updatePassForm = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.currentTarget
    setPassForm((current) => ({ ...current, [name]: value }))
  }

  const submitPassForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSubmit) {
      return
    }

    createPass({
      benefit: `${passForm.scope.trim()} ${passForm.discountRate.trim()}% 상시 할인`,
      name: passForm.name.trim(),
      period: "30 · 60 · 90일",
    })
    setPassForm(emptyPassForm)
  }

  return (
    <AppShell>
      <PageHeader
        action={<AdminPageHeaderAction label="패스 추가" />}
        description="상권 패스 상품과 기간권 가격을 등록·관리합니다."
        eyebrow="Pass Manage"
        title="패스 관리"
      />

      <section className="mb-7 grid gap-4 md:grid-cols-3">
        <StatCard
          caption="판매상태 토글 가능"
          label="운영 패스"
          tone="success"
          value={`${activeCount}개`}
        />
        <StatCard
          caption="누적 발급량"
          label="발급된 패스"
          value={`${formatNumber(issuedCount)}장`}
        />
        <StatCard
          caption="전체 패스 사용 합계"
          label="사용 완료"
          tone="accent"
          value={`${formatNumber(usedCount)}건`}
        />
      </section>

      <div className="mb-7 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <PassProductForm
          canSubmit={canSubmit}
          form={passForm}
          onChange={updatePassForm}
          onSubmit={submitPassForm}
        />
        <PassPreview form={passForm} />
      </div>

      <TableShell>
        <thead className="bg-[var(--surface-sunken)]">
          <tr>
            <TableHeadCell>패스명</TableHeadCell>
            <TableHeadCell>범위 · 혜택</TableHeadCell>
            <TableHeadCell>기간 · 가격</TableHeadCell>
            <TableHeadCell>발급</TableHeadCell>
            <TableHeadCell>사용</TableHeadCell>
            <TableHeadCell>판매상태</TableHeadCell>
            <TableHeadCell>관리</TableHeadCell>
          </tr>
        </thead>
        <tbody>
          {passes.map((pass) => (
            <tr className="border-[var(--border)] border-t" key={pass.id}>
              <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
                {pass.name}
              </td>
              <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">{pass.benefit}</td>
              <td className="whitespace-nowrap px-5 py-[13px]">
                <div className="text-[12px] text-[var(--ink-faint)]">{pass.period}</div>
                <div className="mt-0.5 font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                  가격 명세 대기
                </div>
              </td>
              <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                {formatNumber(pass.issued)}
              </td>
              <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                {formatNumber(pass.used)}
              </td>
              <td className="px-5 py-[13px]">
                <StatusPill tone={passStatusTone[pass.status]}>
                  {passStatusLabel(pass.status)}
                </StatusPill>
              </td>
              <td className="px-5 py-[13px]">
                <RowActionButton
                  disabled={pass.status === "종료"}
                  onClick={() => closePass(pass.id)}
                  tone="danger"
                >
                  판매 중단
                </RowActionButton>
              </td>
            </tr>
          ))}
        </tbody>
      </TableShell>
    </AppShell>
  )
}

function isPassFormSubmittable(form: PassFormState): boolean {
  return (
    form.name.trim().length > 0 &&
    form.scope.trim().length > 0 &&
    form.discountRate.trim().length > 0 &&
    form.price30.trim().length > 0
  )
}

function passStatusLabel(status: PassStatus): string {
  if (status === "종료") {
    return "판매 중단"
  }
  return "판매중"
}
