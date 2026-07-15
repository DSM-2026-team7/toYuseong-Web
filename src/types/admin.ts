export type StatusTone = "neutral" | "warning" | "success" | "error" | "accent"

export type ApiErrorResponse = {
  readonly error: string
  readonly message: string
}

export type FastApiErrorResponse = {
  readonly detail:
    | string
    | {
        readonly error?: string
        readonly message?: string
      }
}

export type LoginResponse = {
  readonly token: string
  readonly admin_id: number
  readonly name: string
  readonly must_change_password: boolean
}

export type ChangePasswordResponse = {
  readonly token: string
  readonly message: string
}

export type DashboardResponse = {
  readonly stats: {
    readonly total_coupons_issued: number
    readonly total_coupons_used: number
    readonly registered_stores: number
    readonly estimated_subsidy: number
  }
  readonly recent_activities: readonly RecentActivity[]
  readonly pending_applications: number
  readonly total_applications_reviewed: number
}

export type RecentActivity = {
  readonly timestamp: string
  readonly type: string
  readonly type_label: string
  readonly store_name: string | null
  readonly content: string
  readonly status: string
  readonly note: string | null
}

export type ApplicationStatus = "pending" | "approved" | "rejected"
export type ApplicationFilter = ApplicationStatus | "all"

export type ApplicationListItem = {
  readonly id: number
  readonly name: string
  readonly category: string
  readonly region: string
  readonly applicant_name: string
  readonly applied_at: string
  readonly status: ApplicationStatus
  readonly application_type: string
}

export type ApplicationCreatePayload = {
  readonly name: string
  readonly address: string
  readonly category: string
  readonly region: string
  readonly business_number: string
  readonly business_hours: string
  readonly phone: string
  readonly applicant_name: string
}

export type ApplicationActionResponse = {
  readonly id: number
  readonly status: ApplicationStatus
  readonly message: string
}

export type ApplicationsResponse = {
  readonly applications: readonly ApplicationListItem[]
  readonly counts: {
    readonly pending: number
    readonly approved: number
    readonly rejected: number
  }
}

export type ApplicationDetail = ApplicationListItem & {
  readonly address: string | null
  readonly business_number: string
  readonly business_hours: string
  readonly phone: string
  readonly reject_reason: string | null
  readonly reviewed_at: string | null
  readonly store_id: number | null
}

export type SettlementStatus = "pending" | "completed"

export type SettlementsResponse = {
  readonly stats: {
    readonly total_subsidy: number
    readonly pending_amount: number
    readonly completed_amount: number
  }
  readonly stores: readonly SettlementStore[]
  readonly year: number
  readonly month: number
}

export type SettlementStore = {
  readonly store_id: number
  readonly store_name: string
  readonly transaction_count: number
  readonly subsidy_amount: number
  readonly status: SettlementStatus
}

export type SettlementDetail = {
  readonly store_id: number
  readonly store_name: string
  readonly year: number
  readonly month: number
  readonly transaction_count: number
  readonly total_subsidy: number
  readonly transactions: readonly SettlementTransaction[]
  readonly status: SettlementStatus
  readonly processed_at: string | null
}

export type SettlementTransaction = {
  readonly timestamp: string
  readonly user_name: string
  readonly payment_amount: number
  readonly discount_rate: number
  readonly discount_amount: number
  readonly note: string | null
}

export type SettlementProcessResponse = {
  readonly store_id: number
  readonly store_name: string
  readonly amount: number
  readonly status: SettlementStatus
  readonly message: string
  readonly transaction_count: number
  readonly processed_at: string | null
}

export type SettlementBatchProcessResponse = {
  readonly year: number
  readonly month: number
  readonly processed_store_count: number
  readonly total_amount: number
  readonly stores: readonly SettlementProcessResponse[]
  readonly message: string
}

export type PassScope = "all" | "category" | "store"
export type PassSaleStatus = "on_sale" | "stopped"

export type CommercePass = {
  readonly id: number
  readonly name: string
  readonly scope: PassScope
  readonly scope_category: string | null
  readonly discount_rate: number
  readonly duration_days: number
  readonly price: number
  readonly max_discount_amount: number | null
  readonly price_tiers: readonly PassPriceTier[]
  readonly sale_status: PassSaleStatus
}

export type PassPriceTier = {
  readonly duration_days: number
  readonly price: number
}

export type PassesResponse = {
  readonly passes: readonly CommercePass[]
}

export type PassDetail = CommercePass & {
  readonly scope_store_id: number | null
  readonly target_desc: string
}

export type PassActionResponse = {
  readonly id: number
  readonly message: string
}

export type PassPayload = {
  readonly name: string
  readonly scope: PassScope
  readonly scope_category: string | null
  readonly scope_store_id: number | null
  readonly discount_rate: number
  readonly max_discount_amount: number
  readonly target_desc: string
  readonly price_tiers: readonly PassPriceTier[]
  readonly sale_status: PassSaleStatus
}
