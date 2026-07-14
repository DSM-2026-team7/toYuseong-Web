import type { ChangeEvent, FormEvent } from "react"
import { DetailCard } from "./AdminUi"

export type PassFormState = {
  readonly name: string
  readonly scope: string
  readonly discountRate: string
  readonly price30: string
  readonly price60: string
  readonly price90: string
}

export const emptyPassForm: PassFormState = {
  name: "",
  scope: "",
  discountRate: "",
  price30: "",
  price60: "",
  price90: "",
}

type PassProductFormProps = {
  readonly canSubmit: boolean
  readonly form: PassFormState
  readonly onChange: (event: ChangeEvent<HTMLInputElement>) => void
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function PassProductForm({ canSubmit, form, onChange, onSubmit }: PassProductFormProps) {
  return (
    <form
      className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-6"
      onSubmit={onSubmit}
    >
      <div className="mb-5">
        <h2 className="m-0 font-bold text-[17px] text-[var(--ink)]">패스 등록 · 편집</h2>
        <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
          디자인 명세 기준 30/60/90일 가격 입력 구조입니다.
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
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[13px] text-[var(--success)]">판매중</span>
          <span className="relative h-[26px] w-11 rounded-full bg-[var(--primary)]">
            <span className="absolute top-[3px] left-[21px] size-5 rounded-full bg-[var(--primary-fg)]" />
          </span>
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          className="rounded-[10px] bg-[var(--primary)] px-5 py-3 font-semibold text-[14px] text-[var(--primary-fg)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-40"
          disabled={!canSubmit}
          type="submit"
        >
          저장
        </button>
      </div>
    </form>
  )
}

export function PassPreview({ form }: { readonly form: PassFormState }) {
  const name = form.name.trim() === "" ? "패스 미리보기" : form.name
  const scope = form.scope.trim() === "" ? "상권" : form.scope
  const rate = form.discountRate.trim() === "" ? "—" : `${form.discountRate}%`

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
        디자인 자료의 Ticket 프리뷰 구조를 웹 admin 안에서 재현했습니다. 실제 소비자 앱 티켓
        컴포넌트와의 완전 동일성은 앱 프로젝트에서 맞춰야 합니다.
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
