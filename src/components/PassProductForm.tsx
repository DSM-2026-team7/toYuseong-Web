import type { ChangeEvent, FormEvent } from "react"
import { DetailCard } from "./AdminUi"

export type PassFormState = {
  readonly name: string
  readonly scope: string
  readonly discountRate: string
  readonly maxDiscountAmount: string
  readonly price30: string
  readonly price60: string
  readonly price90: string
}

export const emptyPassForm: PassFormState = {
  name: "",
  scope: "",
  discountRate: "",
  maxDiscountAmount: "",
  price30: "",
  price60: "",
  price90: "",
}

type PassProductFormProps = {
  readonly canSubmit: boolean
  readonly form: PassFormState
  readonly onChange: (event: ChangeEvent<HTMLInputElement>) => void
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void
  readonly submitLabel: string
  readonly title: string
}

export function PassProductForm({
  canSubmit,
  form,
  onChange,
  onSubmit,
  submitLabel,
  title,
}: PassProductFormProps) {
  return (
    <form
      className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-6"
      onSubmit={onSubmit}
    >
      <div className="mb-5">
        <h2 className="m-0 font-bold text-[17px] text-[var(--ink)]">{title}</h2>
        <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
          기간, 가격, 최대 누적 할인금액은 신규 구매자에게만 적용됩니다.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <TextField label="패스명" name="name" onChange={onChange} value={form.name} />
        <TextField label="범위" name="scope" onChange={onChange} value={form.scope} />
        <TextField
          label="할인율"
          name="discountRate"
          onChange={onChange}
          suffix="%"
          value={form.discountRate}
        />
        <TextField
          label="최대 누적 할인금액"
          name="maxDiscountAmount"
          onChange={onChange}
          suffix="원"
          value={form.maxDiscountAmount}
        />
      </div>

      <div className="mt-5 border-[var(--border)] border-t pt-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="font-semibold text-[13px] text-[var(--ink)]">기간권 가격</div>
          <div className="text-[12px] text-[var(--ink-faint)]">판매 가격 (원)</div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <PriceField label="30일" name="price30" onChange={onChange} value={form.price30} />
          <PriceField label="60일" name="price60" onChange={onChange} value={form.price60} />
          <PriceField label="90일" name="price90" onChange={onChange} value={form.price90} />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-[var(--border)] border-t pt-5">
        <div>
          <div className="font-semibold text-[14px] text-[var(--ink)]">판매 상태</div>
          <div className="mt-1 text-[12px] text-[var(--ink-faint)]">
            저장 후 소비자 패스 마켓에 노출
          </div>
        </div>
        <span className="rounded-full bg-[color-mix(in_srgb,var(--success)_14%,transparent)] px-3 py-1.5 font-semibold text-[13px] text-[var(--success)]">
          판매중
        </span>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          className="rounded-[10px] bg-[var(--primary)] px-5 py-3 font-semibold text-[14px] text-[var(--primary-fg)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-40"
          disabled={!canSubmit}
          type="submit"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

export function PassPreview({ form }: { readonly form: PassFormState }) {
  const name = form.name.trim() === "" ? "패스 미리보기" : form.name
  const scope = form.scope.trim() === "" ? "상권" : form.scope
  const rate = form.discountRate.trim() === "" ? "—" : `${form.discountRate}%`
  const maxDiscount =
    form.maxDiscountAmount.trim() === "" ? "한도 미정" : `최대 ${form.maxDiscountAmount}원`

  return (
    <DetailCard>
      <div className="mb-4 font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.08em]">
        소비자 노출 미리보기
      </div>
      <div className="relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--coupon-pass-bg)] p-5">
        <div className="font-[var(--font-cond)] font-semibold text-[12px] text-[var(--coupon-pass)] uppercase tracking-[.1em]">
          PASS
        </div>
        <h2 className="mt-3 mb-1 font-bold text-[20px] text-[var(--ink)]">{name}</h2>
        <p className="m-0 text-[13px] text-[var(--ink-muted)]">{scope} 패스 상품</p>
        <div className="mt-5 flex items-end justify-between border-[var(--border)] border-t pt-4">
          <div className="font-[var(--font-mono)] font-semibold text-[30px] text-[var(--ink)]">
            {rate}
            <span className="ml-1 text-[13px] text-[var(--ink-faint)]">OFF</span>
          </div>
          <div className="font-[var(--font-mono)] text-[12px] text-[var(--ink-muted)]">30일~</div>
        </div>
      </div>
      <p className="mt-4 mb-0 text-[12px] leading-5 text-[var(--ink-faint)]">
        {maxDiscount} · 수정 및 삭제는 기존 구매자의 구매 당시 조건에 영향을 주지 않습니다.
      </p>
    </DetailCard>
  )
}

function TextField({
  label,
  name,
  onChange,
  suffix,
  value,
}: {
  readonly label: string
  readonly name: keyof PassFormState
  readonly onChange: (event: ChangeEvent<HTMLInputElement>) => void
  readonly suffix?: string
  readonly value: string
}) {
  return (
    <label>
      <span className="mb-1.5 block font-semibold text-[13px] text-[var(--ink)]">{label}</span>
      <span className="flex h-[46px] items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3">
        <input
          className="min-w-0 flex-1 border-none bg-transparent text-[15px] text-[var(--ink)] outline-none"
          name={name}
          onChange={onChange}
          value={value}
        />
        {suffix === undefined ? null : (
          <span className="font-[var(--font-mono)] text-[15px] text-[var(--ink-faint)]">
            {suffix}
          </span>
        )}
      </span>
    </label>
  )
}

function PriceField({
  label,
  name,
  onChange,
  value,
}: {
  readonly label: string
  readonly name: keyof PassFormState
  readonly onChange: (event: ChangeEvent<HTMLInputElement>) => void
  readonly value: string
}) {
  return (
    <label>
      <span className="mb-1.5 flex h-9 items-center justify-center rounded-[10px] bg-[var(--surface-sunken)] font-semibold text-[13px] text-[var(--ink)]">
        {label}
      </span>
      <span className="flex h-[46px] items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3">
        <input
          className="min-w-0 flex-1 border-none bg-transparent font-[var(--font-mono)] text-[15px] text-[var(--ink)] outline-none"
          name={name}
          onChange={onChange}
          value={value}
        />
        <span className="font-[var(--font-mono)] text-[15px] text-[var(--ink-faint)]">원</span>
      </span>
    </label>
  )
}
