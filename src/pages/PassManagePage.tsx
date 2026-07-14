import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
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
import { createPass, getPasses, updatePassStatus } from "../lib/adminApi"
import { formatNumber, formatWon } from "../lib/formatters"
import type { CommercePass, PassPayload, PassSaleStatus, StatusTone } from "../types/admin"

const passStatusLabel: Record<PassSaleStatus, string> = {
  discontinued: "판매 중단",
  on_sale: "판매중",
}

const passStatusTone: Record<PassSaleStatus, StatusTone> = {
  discontinued: "neutral",
  on_sale: "success",
}

export function PassManagePage() {
  useDocumentTitle("패스 관리 · toYuseong 관리자")
  const queryClient = useQueryClient()
  const passesQuery = useQuery({
    queryFn: getPasses,
    queryKey: ["admin", "passes"],
  })
  const passes = passesQuery.data?.passes ?? []
  const [passForm, setPassForm] = useState<PassFormState>(emptyPassForm)
  const createMutation = useMutation({
    mutationFn: createPass,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "passes"] }),
  })
  const statusMutation = useMutation({
    mutationFn: ({
      passId,
      saleStatus,
    }: {
      readonly passId: number
      readonly saleStatus: PassSaleStatus
    }) => updatePassStatus(passId, saleStatus),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "passes"] }),
  })
  const activeCount = passes.filter((pass) => pass.sale_status === "on_sale").length
  const discontinuedCount = passes.filter((pass) => pass.sale_status === "discontinued").length
  const priceTierCount = passes.reduce((sum, pass) => sum + pass.price_tiers.length, 0)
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

    createMutation.mutate(toPassPayload(passForm), {
      onSuccess: () => setPassForm(emptyPassForm),
    })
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
          caption="판매상태 변경 가능"
          label="판매중 패스"
          tone="success"
          value={`${activeCount}개`}
        />
        <StatCard caption="판매 중단 상태" label="중단 패스" value={`${discontinuedCount}개`} />
        <StatCard
          caption="기간별 가격 옵션"
          label="가격 옵션"
          tone="accent"
          value={`${formatNumber(priceTierCount)}개`}
        />
      </section>

      <div className="mb-7 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <PassProductForm
          canSubmit={canSubmit && !createMutation.isPending}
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
            <PassRow
              key={pass.id}
              onClose={(passId) => statusMutation.mutate({ passId, saleStatus: "discontinued" })}
              pass={pass}
            />
          ))}
        </tbody>
      </TableShell>
    </AppShell>
  )
}

function PassRow({
  onClose,
  pass,
}: {
  readonly onClose: (passId: number) => void
  readonly pass: CommercePass
}) {
  return (
    <tr className="border-[var(--border)] border-t">
      <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
        {pass.name}
      </td>
      <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">
        {describePassScope(pass)} · {pass.discount_rate}% 할인
      </td>
      <td className="whitespace-nowrap px-5 py-[13px]">
        <div className="font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
          {formatPriceTiers(pass)}
        </div>
      </td>
      <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-faint)]">
        -
      </td>
      <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-faint)]">
        -
      </td>
      <td className="px-5 py-[13px]">
        <StatusPill tone={passStatusTone[pass.sale_status]}>
          {passStatusLabel[pass.sale_status]}
        </StatusPill>
      </td>
      <td className="px-5 py-[13px]">
        <RowActionButton
          disabled={pass.sale_status === "discontinued"}
          onClick={() => onClose(pass.id)}
          tone="danger"
        >
          판매 중단
        </RowActionButton>
      </td>
    </tr>
  )
}

function isPassFormSubmittable(form: PassFormState): boolean {
  const discountRate = Number(form.discountRate)
  const price30 = Number(form.price30)

  return (
    form.name.trim().length > 0 &&
    form.scope.trim().length > 0 &&
    Number.isFinite(discountRate) &&
    discountRate > 0 &&
    Number.isFinite(price30) &&
    price30 > 0
  )
}

function toPassPayload(form: PassFormState): PassPayload {
  const scopeCategory = form.scope.trim()
  const discountRate = Number(form.discountRate)

  return {
    discount_rate: discountRate,
    name: form.name.trim(),
    price_tiers: buildPriceTiers(form),
    sale_status: "on_sale",
    scope: "category",
    scope_category: scopeCategory,
    scope_store_id: null,
    target_desc: `유성구 ${scopeCategory} ${discountRate}% 할인`,
  }
}

function buildPriceTiers(form: PassFormState) {
  return [
    { duration_days: 30, price: Number(form.price30) },
    { duration_days: 60, price: Number(form.price60) },
    { duration_days: 90, price: Number(form.price90) },
  ].filter((tier) => Number.isFinite(tier.price) && tier.price > 0)
}

function describePassScope(pass: CommercePass): string {
  if (pass.scope === "all") {
    return "전체"
  }
  return pass.scope_category ?? "대상 미지정"
}

function formatPriceTiers(pass: CommercePass): string {
  if (pass.price_tiers.length === 0) {
    return "가격 명세 없음"
  }
  return pass.price_tiers
    .map((tier) => `${tier.duration_days}일 ${formatWon(tier.price)}`)
    .join(" · ")
}
