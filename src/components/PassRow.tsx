import { formatNumber, formatWon } from "../lib/formatters"
import type { CommercePass, PassSaleStatus, StatusTone } from "../types/admin"
import { RowActionButton, StatusPill } from "./AdminUi"

const passStatusLabel: Record<PassSaleStatus, string> = {
  on_sale: "판매중",
  stopped: "판매 중단",
}

const passStatusTone: Record<PassSaleStatus, StatusTone> = {
  on_sale: "success",
  stopped: "neutral",
}

type PassRowProps = {
  readonly onClose: (passId: number) => void
  readonly onDelete: (passId: number) => void
  readonly onEdit: (pass: CommercePass) => void
  readonly pass: CommercePass
}

export function PassRow({ onClose, onDelete, onEdit, pass }: PassRowProps) {
  return (
    <tr className="border-[var(--border)] border-t">
      <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
        {pass.name}
      </td>
      <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">
        {describePassScope(pass)} · {pass.discount_rate}% 할인 · 최대{" "}
        {formatWon(pass.max_discount_amount ?? 0)}
      </td>
      <td className="whitespace-nowrap px-5 py-[13px]">
        <div className="font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
          {formatPriceTiers(pass)}
        </div>
      </td>
      <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-faint)]">
        {formatNumber(pass.duration_days)}일
      </td>
      <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-faint)]">
        {formatWon(pass.price)}
      </td>
      <td className="px-5 py-[13px]">
        <StatusPill tone={passStatusTone[pass.sale_status]}>
          {passStatusLabel[pass.sale_status]}
        </StatusPill>
      </td>
      <td className="px-5 py-[13px]">
        <div className="flex flex-wrap gap-2">
          <RowActionButton onClick={() => onEdit(pass)}>수정</RowActionButton>
          <RowActionButton
            disabled={pass.sale_status === "stopped"}
            onClick={() => onClose(pass.id)}
          >
            중단
          </RowActionButton>
          <RowActionButton onClick={() => onDelete(pass.id)} tone="danger">
            삭제
          </RowActionButton>
        </div>
      </td>
    </tr>
  )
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
