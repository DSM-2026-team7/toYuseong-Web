import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import type { ChangeEvent, FormEvent } from "react"
import { useState } from "react"
import { PageHeader, PageState, StatCard, TableHeadCell, TableShell } from "../components/AdminUi"
import { AdminPageHeaderAction, AppShell } from "../components/AppShell"
import {
  emptyPassForm,
  type PassFormState,
  PassPreview,
  PassProductForm,
} from "../components/PassProductForm"
import { PassRow } from "../components/PassRow"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import {
  createPass,
  deletePass,
  getPassDetail,
  getPasses,
  updatePass,
  updatePassStatus,
} from "../lib/adminApi"
import { formatNumber } from "../lib/formatters"
import type { CommercePass, PassDetail, PassPayload, PassSaleStatus } from "../types/admin"

export function PassManagePage() {
  useDocumentTitle("패스 관리 · toYuseong 관리자")
  const queryClient = useQueryClient()
  const passesQuery = useQuery({
    queryFn: getPasses,
    queryKey: ["admin", "passes"],
  })
  const passes = passesQuery.data?.passes ?? []
  const [editingPassId, setEditingPassId] = useState<number | null>(null)
  const [passForm, setPassForm] = useState<PassFormState>(emptyPassForm)
  const passDetailQuery = useQuery({
    enabled: editingPassId !== null,
    queryFn: () => getPassDetail(editingPassId ?? 0),
    queryKey: ["admin", "passes", "detail", editingPassId],
  })
  const createMutation = useMutation({
    mutationFn: createPass,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "passes"] }),
  })
  const updateMutation = useMutation({
    mutationFn: ({ passId, payload }: { readonly passId: number; readonly payload: PassPayload }) =>
      updatePass(passId, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "passes"] }),
  })
  const deleteMutation = useMutation({
    mutationFn: deletePass,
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
  const discontinuedCount = passes.filter((pass) => pass.sale_status === "stopped").length
  const priceTierCount = passes.reduce((sum, pass) => sum + pass.price_tiers.length, 0)
  const editingPassDetail = passDetailQuery.data
  const canSubmit = isPassFormSubmittable(passForm)
  const editingPass = passes.find((pass) => pass.id === editingPassId)

  const updatePassForm = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.currentTarget
    setPassForm((current) => ({ ...current, [name]: value }))
  }

  const submitPassForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSubmit) {
      return
    }

    const payload = toPassPayload(
      passForm,
      editingPass?.sale_status ?? "on_sale",
      editingPassDetail ?? editingPass,
    )
    if (editingPassId === null) {
      createMutation.mutate(payload, {
        onSuccess: () => setPassForm(emptyPassForm),
      })
      return
    }
    updateMutation.mutate(
      { passId: editingPassId, payload },
      {
        onSuccess: () => {
          setEditingPassId(null)
          setPassForm(emptyPassForm)
        },
      },
    )
  }

  const editPass = (pass: CommercePass) => {
    setEditingPassId(pass.id)
    setPassForm(toPassFormState(pass))
  }

  const cancelEdit = () => {
    setEditingPassId(null)
    setPassForm(emptyPassForm)
  }

  return (
    <AppShell>
      <PageHeader
        action={
          <AdminPageHeaderAction label={editingPassId === null ? "패스 추가" : "패스 수정 중"} />
        }
        description="상권 패스 상품과 기간권 가격을 등록·관리합니다."
        eyebrow="Pass Manage"
        title="패스 관리"
      />

      {passesQuery.data === undefined ? null : (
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
      )}

      {passesQuery.isLoading ? <PageState>패스 목록을 불러오는 중입니다.</PageState> : null}
      {passesQuery.error instanceof Error ? (
        <PageState tone="error">{passesQuery.error.message}</PageState>
      ) : null}

      <div className="mb-7 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <PassProductForm
          canSubmit={
            canSubmit &&
            !createMutation.isPending &&
            !updateMutation.isPending &&
            (editingPassId === null || !passDetailQuery.isFetching)
          }
          form={passForm}
          onChange={updatePassForm}
          onSubmit={submitPassForm}
          submitLabel={editingPassId === null ? "저장" : "수정 저장"}
          title={editingPassId === null ? "패스 등록" : "패스 편집"}
        />
        <PassPreview form={passForm} />
      </div>
      {editingPassId === null ? null : (
        <button
          className="mb-4 rounded-[10px] border border-[var(--border)] px-4 py-2.5 text-[13px] font-semibold text-[var(--ink-muted)]"
          onClick={cancelEdit}
          type="button"
        >
          편집 취소
        </button>
      )}

      {passesQuery.data === undefined ? null : (
        <TableShell>
          <thead className="bg-[var(--surface-sunken)]">
            <tr>
              <TableHeadCell>패스명</TableHeadCell>
              <TableHeadCell>범위 · 혜택</TableHeadCell>
              <TableHeadCell>기간 · 가격</TableHeadCell>
              <TableHeadCell>대표 기간</TableHeadCell>
              <TableHeadCell>대표 가격</TableHeadCell>
              <TableHeadCell>판매상태</TableHeadCell>
              <TableHeadCell>관리</TableHeadCell>
            </tr>
          </thead>
          <tbody>
            {passes.map((pass) => (
              <PassRow
                key={pass.id}
                onDelete={deleteMutation.mutate}
                onEdit={editPass}
                onClose={(passId) => statusMutation.mutate({ passId, saleStatus: "stopped" })}
                pass={pass}
              />
            ))}
          </tbody>
        </TableShell>
      )}
    </AppShell>
  )
}

function isPassFormSubmittable(form: PassFormState): boolean {
  const discountRate = Number(form.discountRate)
  const price30 = Number(form.price30)
  const maxDiscountAmount = Number(form.maxDiscountAmount)

  return (
    form.name.trim().length > 0 &&
    form.scope.trim().length > 0 &&
    Number.isFinite(discountRate) &&
    discountRate > 0 &&
    Number.isFinite(maxDiscountAmount) &&
    maxDiscountAmount > 0 &&
    Number.isFinite(price30) &&
    price30 > 0
  )
}

function toPassPayload(
  form: PassFormState,
  saleStatus: PassSaleStatus,
  previousPass?: CommercePass | PassDetail,
): PassPayload {
  const scopeCategory = form.scope.trim()
  const discountRate = Number(form.discountRate)
  const scope = previousPass?.scope ?? "category"
  const scopeStoreId = getScopeStoreId(previousPass)
  const priceTiers =
    previousPass !== undefined && hasUnsupportedPriceTiers(previousPass)
      ? previousPass.price_tiers
      : buildPriceTiers(form)
  const targetDesc =
    previousPass !== undefined && "target_desc" in previousPass
      ? previousPass.target_desc
      : `유성구 ${scopeCategory} ${discountRate}% 할인`

  return {
    discount_rate: discountRate,
    max_discount_amount: Number(form.maxDiscountAmount),
    name: form.name.trim(),
    price_tiers: priceTiers,
    sale_status: saleStatus,
    scope,
    scope_category: scope === "category" ? scopeCategory : (previousPass?.scope_category ?? null),
    scope_store_id: scope === "store" ? (scopeStoreId ?? null) : null,
    target_desc: targetDesc,
  }
}

function toPassFormState(pass: CommercePass): PassFormState {
  const price30 = pass.price_tiers.find((tier) => tier.duration_days === 30)?.price
  const price60 = pass.price_tiers.find((tier) => tier.duration_days === 60)?.price
  const price90 = pass.price_tiers.find((tier) => tier.duration_days === 90)?.price
  return {
    discountRate: String(pass.discount_rate),
    maxDiscountAmount: pass.max_discount_amount === null ? "" : String(pass.max_discount_amount),
    name: pass.name,
    price30: price30 === undefined ? "" : String(price30),
    price60: price60 === undefined ? "" : String(price60),
    price90: price90 === undefined ? "" : String(price90),
    scope: pass.scope_category ?? "전체",
  }
}

function buildPriceTiers(form: PassFormState) {
  return [
    { duration_days: 30, price: Number(form.price30) },
    { duration_days: 60, price: Number(form.price60) },
    { duration_days: 90, price: Number(form.price90) },
  ].filter((tier) => Number.isFinite(tier.price) && tier.price > 0)
}

function hasUnsupportedPriceTiers(pass: CommercePass | PassDetail): boolean {
  const supportedDurations = new Set([30, 60, 90])
  return pass.price_tiers.some((tier) => !supportedDurations.has(tier.duration_days))
}

function getScopeStoreId(pass: CommercePass | PassDetail | undefined): number | null {
  if (pass === undefined || !("scope_store_id" in pass)) {
    return null
  }
  return pass.scope_store_id
}
