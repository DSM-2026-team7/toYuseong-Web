import { create } from "zustand"
import { initialMerchants, initialPasses, initialSettlements } from "../data/mockAdminData"
import type { CommercePass, MerchantReview, NewPassInput, Settlement } from "../types/admin"

type AdminState = {
  readonly merchants: readonly MerchantReview[]
  readonly settlements: readonly Settlement[]
  readonly passes: readonly CommercePass[]
  readonly approveMerchant: (merchantId: string) => void
  readonly requestMerchantRevision: (merchantId: string) => void
  readonly rejectMerchant: (merchantId: string) => void
  readonly reviewSettlement: (settlementId: string) => void
  readonly markSettlementPaid: (settlementId: string) => void
  readonly rejectSettlement: (settlementId: string) => void
  readonly createPass: (input: NewPassInput) => void
  readonly closePass: (passId: string) => void
}

export const useAdminStore = create<AdminState>((set) => ({
  merchants: initialMerchants,
  settlements: initialSettlements,
  passes: initialPasses,
  approveMerchant: (merchantId) =>
    set((state) => ({
      merchants: state.merchants.map((merchant) =>
        merchant.id === merchantId
          ? { ...merchant, documents: "서류 확인 완료", status: "승인 완료" }
          : merchant,
      ),
    })),
  requestMerchantRevision: (merchantId) =>
    set((state) => ({
      merchants: state.merchants.map((merchant) =>
        merchant.id === merchantId
          ? { ...merchant, documents: "사업자등록증 보완 필요", status: "보완 요청" }
          : merchant,
      ),
    })),
  rejectMerchant: (merchantId) =>
    set((state) => ({
      merchants: state.merchants.map((merchant) =>
        merchant.id === merchantId ? { ...merchant, status: "반려" } : merchant,
      ),
    })),
  reviewSettlement: (settlementId) =>
    set((state) => ({
      settlements: state.settlements.map((settlement) =>
        settlement.id === settlementId ? { ...settlement, status: "검토 중" } : settlement,
      ),
    })),
  markSettlementPaid: (settlementId) =>
    set((state) => ({
      settlements: state.settlements.map((settlement) =>
        settlement.id === settlementId ? { ...settlement, status: "지급 완료" } : settlement,
      ),
    })),
  rejectSettlement: (settlementId) =>
    set((state) => ({
      settlements: state.settlements.map((settlement) =>
        settlement.id === settlementId ? { ...settlement, status: "반려" } : settlement,
      ),
    })),
  createPass: (input) =>
    set((state) => ({
      passes: [
        {
          id: `pass-created-${state.passes.length + 1}`,
          name: input.name,
          benefit: input.benefit,
          period: input.period,
          issued: 0,
          used: 0,
          status: "예약",
        },
        ...state.passes,
      ],
    })),
  closePass: (passId) =>
    set((state) => ({
      passes: state.passes.map((pass) => (pass.id === passId ? { ...pass, status: "종료" } : pass)),
    })),
}))
