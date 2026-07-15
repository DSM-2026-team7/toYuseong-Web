import { HTTPError } from "ky"
import type {
  ApiErrorResponse,
  ApplicationActionResponse,
  ApplicationCreatePayload,
  ApplicationDetail,
  ApplicationFilter,
  ApplicationsResponse,
  ChangePasswordResponse,
  CommercePass,
  DashboardResponse,
  FastApiErrorResponse,
  LoginResponse,
  PassActionResponse,
  PassDetail,
  PassesResponse,
  PassPayload,
  PassSaleStatus,
  SettlementBatchProcessResponse,
  SettlementDetail,
  SettlementProcessResponse,
  SettlementStore,
  SettlementsResponse,
} from "../types/admin"

export type ApplicationListParams = {
  readonly search?: string
  readonly status?: ApplicationFilter
}

export type SettlementListParams = {
  readonly month: number
  readonly storeId?: number
  readonly year: number
}

let mockApplicationDetails: ApplicationDetail[] = [
  {
    address: "대전 유성구 테스트로 1",
    applicant_name: "테스트 담당자",
    applied_at: "2026-07-15T10:00:00+09:00",
    application_type: "new",
    business_hours: "10:00-22:00",
    business_number: "305-00-00001",
    category: "테스트",
    id: 100,
    name: "테스트",
    phone: "042-000-0000",
    region: "온천1동",
    reject_reason: null,
    reviewed_at: null,
    status: "pending",
    store_id: null,
  },
  {
    address: "대전 유성구 온천로 45",
    applicant_name: "김민준",
    applied_at: "2026-07-14T09:30:00+09:00",
    application_type: "new",
    business_hours: "10:00-21:00",
    business_number: "305-12-88421",
    category: "카페",
    id: 101,
    name: "온천로 커피",
    phone: "042-826-1045",
    region: "온천1동",
    reject_reason: null,
    reviewed_at: null,
    status: "pending",
    store_id: null,
  },
  {
    address: "대전 유성구 대학로 91",
    applicant_name: "이서연",
    applied_at: "2026-07-13T16:10:00+09:00",
    application_type: "new",
    business_hours: "11:00-22:00",
    business_number: "314-09-22108",
    category: "음식점",
    id: 102,
    name: "궁동 덮밥집",
    phone: "042-863-7782",
    region: "온천2동",
    reject_reason: null,
    reviewed_at: null,
    status: "pending",
    store_id: null,
  },
  {
    address: "대전 유성구 전민로 58",
    applicant_name: "박지훈",
    applied_at: "2026-07-11T13:25:00+09:00",
    application_type: "update",
    business_hours: "09:00-20:00",
    business_number: "306-81-19044",
    category: "베이커리",
    id: 103,
    name: "전민동 베이크",
    phone: "042-867-3301",
    region: "전민동",
    reject_reason: null,
    reviewed_at: "2026-07-12T10:20:00+09:00",
    status: "approved",
    store_id: 203,
  },
  {
    address: "대전 유성구 노은동로 77",
    applicant_name: "최하은",
    applied_at: "2026-07-10T11:40:00+09:00",
    application_type: "new",
    business_hours: "12:00-23:00",
    business_number: "305-31-77290",
    category: "분식",
    id: 104,
    name: "노은 떡볶이",
    phone: "042-823-9004",
    region: "노은1동",
    reject_reason: "사업자등록번호 확인이 필요합니다.",
    reviewed_at: "2026-07-11T15:05:00+09:00",
    status: "rejected",
    store_id: null,
  },
]

const mockRecentActivities: DashboardResponse["recent_activities"] = [
  {
    content: "온천로 커피 신규 신청 접수",
    note: "서류 확인 대기",
    status: "대기",
    store_name: "온천로 커피",
    timestamp: "2026-07-14T09:30:00+09:00",
    type: "application",
    type_label: "매장 심사",
  },
  {
    content: "궁동 덮밥집 신규 신청 접수",
    note: "담당자 배정",
    status: "대기",
    store_name: "궁동 덮밥집",
    timestamp: "2026-07-13T16:10:00+09:00",
    type: "application",
    type_label: "매장 심사",
  },
  {
    content: "유성 카페 패스 30일권 정산 생성",
    note: "7월 정산",
    status: "완료",
    store_name: "전민동 베이크",
    timestamp: "2026-07-12T18:00:00+09:00",
    type: "settlement",
    type_label: "정산",
  },
]

let mockPasses: PassesResponse = {
  passes: [
    {
      discount_rate: 15,
      duration_days: 30,
      id: 301,
      max_discount_amount: 50_000,
      name: "유성 카페 패스",
      price: 19_900,
      price_tiers: [
        { duration_days: 30, price: 19_900 },
        { duration_days: 60, price: 34_900 },
        { duration_days: 90, price: 49_900 },
      ],
      sale_status: "on_sale",
      scope: "category",
      scope_category: "카페",
    },
    {
      discount_rate: 12,
      duration_days: 30,
      id: 302,
      max_discount_amount: 70_000,
      name: "점심 상권 패스",
      price: 24_900,
      price_tiers: [
        { duration_days: 30, price: 24_900 },
        { duration_days: 60, price: 44_900 },
      ],
      sale_status: "on_sale",
      scope: "category",
      scope_category: "음식점",
    },
    {
      discount_rate: 10,
      duration_days: 30,
      id: 303,
      max_discount_amount: 40_000,
      name: "동네 디저트 패스",
      price: 14_900,
      price_tiers: [{ duration_days: 30, price: 14_900 }],
      sale_status: "stopped",
      scope: "category",
      scope_category: "베이커리",
    },
  ],
}

let mockSettlements: SettlementsResponse = {
  month: 7,
  stats: {
    completed_amount: 512_000,
    pending_amount: 970_000,
    total_subsidy: 1_482_000,
  },
  stores: [
    {
      status: "pending",
      store_id: 201,
      store_name: "온천로 커피",
      subsidy_amount: 420_000,
      transaction_count: 84,
    },
    {
      status: "pending",
      store_id: 202,
      store_name: "궁동 덮밥집",
      subsidy_amount: 550_000,
      transaction_count: 73,
    },
    {
      status: "completed",
      store_id: 203,
      store_name: "전민동 베이크",
      subsidy_amount: 512_000,
      transaction_count: 96,
    },
  ],
  year: 2026,
}

function createMockDashboard(): DashboardResponse {
  const pendingApplications = mockApplicationDetails.filter(
    (application) => application.status === "pending",
  ).length
  const reviewedApplications = mockApplicationDetails.length - pendingApplications

  return {
    pending_applications: pendingApplications,
    recent_activities: mockRecentActivities,
    stats: {
      estimated_subsidy: mockSettlements.stats.pending_amount,
      registered_stores: 28,
      total_coupons_issued: 1240,
      total_coupons_used: 386,
    },
    total_applications_reviewed: reviewedApplications,
  }
}

function createMockTransactions(store: SettlementStore): SettlementDetail["transactions"] {
  return [
    {
      discount_amount: Math.round(store.subsidy_amount / 3),
      discount_rate: 15,
      note: "패스 할인 차액",
      payment_amount: 18_000,
      timestamp: "2026-07-13T12:18:00+09:00",
      user_name: "김*아",
    },
    {
      discount_amount: Math.round(store.subsidy_amount / 4),
      discount_rate: 12,
      note: "패스 할인 차액",
      payment_amount: 24_000,
      timestamp: "2026-07-12T19:42:00+09:00",
      user_name: "이*준",
    },
  ]
}

function createMockSettlementDetail(
  store: SettlementStore,
  year: number,
  month: number,
): SettlementDetail {
  return {
    month,
    processed_at: store.status === "completed" ? "2026-07-12T18:00:00+09:00" : null,
    status: store.status,
    store_id: store.store_id,
    store_name: store.store_name,
    total_subsidy: store.subsidy_amount,
    transaction_count: store.transaction_count,
    transactions: createMockTransactions(store),
    year,
  }
}

function recalculateSettlementStats(
  stores: readonly SettlementStore[],
): SettlementsResponse["stats"] {
  return {
    completed_amount: stores
      .filter((store) => store.status === "completed")
      .reduce((sum, store) => sum + store.subsidy_amount, 0),
    pending_amount: stores
      .filter((store) => store.status === "pending")
      .reduce((sum, store) => sum + store.subsidy_amount, 0),
    total_subsidy: stores.reduce((sum, store) => sum + store.subsidy_amount, 0),
  }
}

function updateSettlementStore(storeId: number, nextStore: SettlementStore): void {
  const stores = mockSettlements.stores.map((store) =>
    store.store_id === storeId ? nextStore : store,
  )
  mockSettlements = {
    ...mockSettlements,
    stats: recalculateSettlementStats(stores),
    stores,
  }
}

function firstMockItem<T>(items: readonly T[]): T {
  const first = items[0]
  if (first === undefined) {
    throw new Error("Mock data is empty")
  }
  return first
}

function getMockApplications(status: ApplicationFilter | undefined): ApplicationsResponse {
  const filteredApplications =
    status === undefined || status === "all"
      ? mockApplicationDetails
      : mockApplicationDetails.filter((application) => application.status === status)
  const applications = filteredApplications.map(
    ({
      address,
      business_hours,
      business_number,
      phone,
      reject_reason,
      reviewed_at,
      store_id,
      ...application
    }) => application,
  )

  return {
    applications,
    counts: {
      approved: mockApplicationDetails.filter((application) => application.status === "approved")
        .length,
      pending: mockApplicationDetails.filter((application) => application.status === "pending")
        .length,
      rejected: mockApplicationDetails.filter((application) => application.status === "rejected")
        .length,
    },
  }
}

function getMockApplicationDetail(applicationId: number): ApplicationDetail {
  return (
    mockApplicationDetails.find((item) => item.id === applicationId) ??
    firstMockItem(mockApplicationDetails)
  )
}

function getMockPassDetail(passId: number): PassDetail {
  const pass =
    mockPasses.passes.find((item) => item.id === passId) ?? firstMockItem(mockPasses.passes)
  return {
    ...pass,
    scope_store_id: null,
    target_desc: `${pass.scope_category ?? "유성구"} 가맹점 ${pass.discount_rate}% 할인`,
  }
}

function getMockSettlementDetail(storeId: number, year: number, month: number): SettlementDetail {
  const store =
    mockSettlements.stores.find((settlement) => settlement.store_id === storeId) ??
    firstMockItem(mockSettlements.stores)
  return createMockSettlementDetail(store, year, month)
}

function toCommercePass(passId: number, payload: PassPayload): CommercePass {
  const priceTier = firstMockItem(payload.price_tiers)
  return {
    discount_rate: payload.discount_rate,
    duration_days: priceTier.duration_days,
    id: passId,
    max_discount_amount: payload.max_discount_amount,
    name: payload.name,
    price: priceTier.price,
    price_tiers: payload.price_tiers,
    sale_status: payload.sale_status,
    scope: payload.scope,
    scope_category: payload.scope_category,
  }
}

export async function loginAdmin(username: string, password: string): Promise<LoginResponse> {
  return {
    admin_id: 1,
    must_change_password: false,
    name: username || "유성구청 관리자",
    token: `mock-admin-token-${password.length}`,
  }
}

export async function changeAdminPassword(newPassword: string): Promise<ChangePasswordResponse> {
  return {
    message: "비밀번호가 변경됐어요",
    token: `mock-admin-token-${newPassword.length}`,
  }
}

export async function logoutAdmin(): Promise<void> {
  return
}

export async function getDashboard(): Promise<DashboardResponse> {
  return createMockDashboard()
}

export async function getApplications(
  params: ApplicationFilter | ApplicationListParams = "pending",
): Promise<ApplicationsResponse> {
  const searchParams =
    typeof params === "string"
      ? { status: params }
      : {
          ...(params.status === undefined ? {} : { status: params.status }),
          ...(params.search === undefined || params.search.trim() === ""
            ? {}
            : { search: params.search.trim() }),
        }

  return getMockApplications(searchParams.status)
}

export async function createApplication(
  payload: ApplicationCreatePayload,
): Promise<ApplicationActionResponse> {
  const id = Math.max(...mockApplicationDetails.map((application) => application.id)) + 1
  mockApplicationDetails = [
    {
      ...payload,
      applied_at: new Date().toISOString(),
      application_type: "new",
      id,
      reject_reason: null,
      reviewed_at: null,
      status: "pending",
      store_id: null,
    },
    ...mockApplicationDetails,
  ]
  return { id, message: `${payload.name} 신청이 접수됐어요`, status: "pending" }
}

export async function getApplicationDetail(applicationId: number): Promise<ApplicationDetail> {
  return getMockApplicationDetail(applicationId)
}

export async function approveApplication(
  applicationId: number,
): Promise<ApplicationActionResponse> {
  mockApplicationDetails = mockApplicationDetails.map((application) =>
    application.id === applicationId
      ? {
          ...application,
          reject_reason: null,
          reviewed_at: new Date().toISOString(),
          status: "approved",
          store_id: application.store_id ?? application.id + 100,
        }
      : application,
  )
  return { id: applicationId, message: "승인 처리됐어요", status: "approved" }
}

export async function rejectApplication(
  applicationId: number,
  reason: string,
): Promise<ApplicationActionResponse> {
  mockApplicationDetails = mockApplicationDetails.map((application) =>
    application.id === applicationId
      ? {
          ...application,
          reject_reason: reason,
          reviewed_at: new Date().toISOString(),
          status: "rejected",
        }
      : application,
  )
  return { id: applicationId, message: `반려 처리됐어요: ${reason}`, status: "rejected" }
}

export async function getSettlements(params: SettlementListParams): Promise<SettlementsResponse> {
  return {
    ...mockSettlements,
    month: params.month,
    year: params.year,
  }
}

export async function getSettlementDetail(
  storeId: number,
  year: number,
  month: number,
): Promise<SettlementDetail> {
  return getMockSettlementDetail(storeId, year, month)
}

export async function processSettlement(
  storeId: number,
  year: number,
  month: number,
): Promise<SettlementProcessResponse> {
  const store =
    mockSettlements.stores.find((item) => item.store_id === storeId) ??
    firstMockItem(mockSettlements.stores)
  const nextStore: SettlementStore = {
    ...store,
    status: "completed",
  }
  updateSettlementStore(storeId, nextStore)
  return {
    amount: nextStore.subsidy_amount,
    message: `${year}년 ${month}월 지급 처리됐어요`,
    processed_at: new Date().toISOString(),
    status: "completed",
    store_id: nextStore.store_id,
    store_name: nextStore.store_name,
    transaction_count: nextStore.transaction_count,
  }
}

export async function processAllSettlements(
  year: number,
  month: number,
): Promise<SettlementBatchProcessResponse> {
  const pendingStores = mockSettlements.stores.filter((store) => store.status === "pending")
  const processedStores: SettlementProcessResponse[] = pendingStores.map((store) => ({
    amount: store.subsidy_amount,
    message: "지급 처리됐어요",
    processed_at: new Date().toISOString(),
    status: "completed",
    store_id: store.store_id,
    store_name: store.store_name,
    transaction_count: store.transaction_count,
  }))
  const stores: SettlementStore[] = mockSettlements.stores.map((store) =>
    store.status === "pending" ? { ...store, status: "completed" } : store,
  )
  mockSettlements = {
    ...mockSettlements,
    stats: recalculateSettlementStats(stores),
    stores,
  }
  return {
    message: "전체 지급 처리됐어요",
    month,
    processed_store_count: pendingStores.length,
    stores: processedStores,
    total_amount: pendingStores.reduce((sum, store) => sum + store.subsidy_amount, 0),
    year,
  }
}

export async function getPasses(): Promise<PassesResponse> {
  return mockPasses
}

export async function getPassDetail(passId: number): Promise<PassDetail> {
  return getMockPassDetail(passId)
}

export async function createPass(payload: PassPayload): Promise<PassActionResponse> {
  const id = Math.max(...mockPasses.passes.map((pass) => pass.id)) + 1
  mockPasses = {
    passes: [toCommercePass(id, payload), ...mockPasses.passes],
  }
  return { id, message: `${payload.name} 패스가 저장됐어요` }
}

export async function updatePass(
  passId: number,
  payload: PassPayload,
): Promise<PassActionResponse> {
  mockPasses = {
    passes: mockPasses.passes.map((pass) =>
      pass.id === passId ? toCommercePass(passId, payload) : pass,
    ),
  }
  return { id: passId, message: `${payload.name} 패스가 수정됐어요` }
}

export async function updatePassStatus(
  passId: number,
  saleStatus: PassSaleStatus,
): Promise<PassActionResponse> {
  mockPasses = {
    passes: mockPasses.passes.map((pass) =>
      pass.id === passId ? { ...pass, sale_status: saleStatus } : pass,
    ),
  }
  return { id: passId, message: `판매 상태가 ${saleStatus}로 변경됐어요` }
}

export async function deletePass(passId: number): Promise<PassActionResponse> {
  mockPasses = {
    passes: mockPasses.passes.filter((pass) => pass.id !== passId),
  }
  return { id: passId, message: "패스가 삭제됐어요" }
}

export async function getApiErrorMessage(error: unknown): Promise<string> {
  if (error instanceof HTTPError) {
    try {
      const body = await error.response.json<ApiErrorResponse | FastApiErrorResponse>()
      if ("message" in body) {
        return body.message
      }
      if (typeof body.detail === "string") {
        return body.detail
      }
      return body.detail.message ?? "요청 처리 중 오류가 발생했어요"
    } catch (parseError) {
      if (parseError instanceof Error) {
        return "요청 처리 중 오류가 발생했어요"
      }
      return "요청 처리 중 오류가 발생했어요"
    }
  }
  if (error instanceof Error) {
    return error.message
  }
  return "알 수 없는 오류가 발생했어요"
}
