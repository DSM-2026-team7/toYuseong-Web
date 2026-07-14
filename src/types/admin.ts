export type StatusTone = "neutral" | "warning" | "success" | "error" | "accent"

export type MerchantStatus = "심사 대기" | "보완 요청" | "승인 완료" | "반려"

export type SettlementStatus = "승인 대기" | "검토 중" | "지급 완료" | "반려"

export type PassStatus = "운영 중" | "예약" | "종료"

export type MerchantReview = {
  readonly id: string
  readonly name: string
  readonly owner: string
  readonly area: string
  readonly submittedAt: string
  readonly documents: string
  readonly status: MerchantStatus
}

export type Settlement = {
  readonly id: string
  readonly store: string
  readonly period: string
  readonly coupons: number
  readonly requested: number
  readonly payout: number
  readonly status: SettlementStatus
}

export type CommercePass = {
  readonly id: string
  readonly name: string
  readonly benefit: string
  readonly period: string
  readonly issued: number
  readonly used: number
  readonly status: PassStatus
}

export type NewPassInput = {
  readonly name: string
  readonly benefit: string
  readonly period: string
}
