import { HTTPError } from "ky"
import type {
  ApiErrorResponse,
  ApplicationActionResponse,
  ApplicationCreatePayload,
  ApplicationDetail,
  ApplicationFilter,
  ApplicationsResponse,
  ChangePasswordResponse,
  DashboardResponse,
  LoginResponse,
  PassActionResponse,
  PassDetail,
  PassesResponse,
  PassPayload,
  PassSaleStatus,
  SettlementDetail,
  SettlementProcessResponse,
  SettlementsResponse,
} from "../types/admin"
import { apiClient } from "./apiClient"

export type ApplicationListParams = {
  readonly search?: string
  readonly status?: ApplicationFilter
}

export type SettlementListParams = {
  readonly month: number
  readonly storeId?: number
  readonly year: number
}

export async function loginAdmin(username: string, password: string): Promise<LoginResponse> {
  return apiClient
    .post("admin/auth/login", {
      json: { password, username },
    })
    .json<LoginResponse>()
}

export async function changeAdminPassword(newPassword: string): Promise<ChangePasswordResponse> {
  return apiClient
    .post("admin/auth/change-password", {
      json: { new_password: newPassword },
    })
    .json<ChangePasswordResponse>()
}

export async function logoutAdmin(): Promise<void> {
  await apiClient.post("admin/auth/logout")
}

export async function getDashboard(): Promise<DashboardResponse> {
  return apiClient.get("admin/dashboard").json<DashboardResponse>()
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

  return apiClient
    .get("admin/applications", {
      searchParams,
    })
    .json<ApplicationsResponse>()
}

export async function createApplication(
  payload: ApplicationCreatePayload,
): Promise<ApplicationActionResponse> {
  return apiClient.post("admin/applications", { json: payload }).json<ApplicationActionResponse>()
}

export async function getApplicationDetail(applicationId: number): Promise<ApplicationDetail> {
  return apiClient.get(`admin/applications/${applicationId}`).json<ApplicationDetail>()
}

export async function approveApplication(
  applicationId: number,
): Promise<ApplicationActionResponse> {
  return apiClient
    .post(`admin/applications/${applicationId}/approve`)
    .json<ApplicationActionResponse>()
}

export async function rejectApplication(
  applicationId: number,
  reason: string,
): Promise<ApplicationActionResponse> {
  return apiClient
    .post(`admin/applications/${applicationId}/reject`, {
      json: { reason },
    })
    .json<ApplicationActionResponse>()
}

export async function getSettlements(params: SettlementListParams): Promise<SettlementsResponse> {
  const searchParams = {
    month: params.month,
    ...(params.storeId === undefined ? {} : { store_id: params.storeId }),
    year: params.year,
  }

  return apiClient
    .get("admin/settlements", {
      searchParams,
    })
    .json<SettlementsResponse>()
}

export async function getSettlementDetail(
  storeId: number,
  year: number,
  month: number,
): Promise<SettlementDetail> {
  return apiClient
    .get(`admin/settlements/${storeId}`, {
      searchParams: { month, year },
    })
    .json<SettlementDetail>()
}

export async function processSettlement(
  storeId: number,
  year: number,
  month: number,
): Promise<SettlementProcessResponse> {
  return apiClient
    .post(`admin/settlements/${storeId}/process`, {
      searchParams: { month, year },
    })
    .json<SettlementProcessResponse>()
}

export async function getPasses(): Promise<PassesResponse> {
  return apiClient.get("admin/passes").json<PassesResponse>()
}

export async function getPassDetail(passId: number): Promise<PassDetail> {
  return apiClient.get(`admin/passes/${passId}`).json<PassDetail>()
}

export async function createPass(payload: PassPayload): Promise<PassActionResponse> {
  return apiClient.post("admin/passes", { json: payload }).json<PassActionResponse>()
}

export async function updatePass(
  passId: number,
  payload: PassPayload,
): Promise<PassActionResponse> {
  return apiClient.put(`admin/passes/${passId}`, { json: payload }).json<PassActionResponse>()
}

export async function updatePassStatus(
  passId: number,
  saleStatus: PassSaleStatus,
): Promise<PassActionResponse> {
  return apiClient
    .patch(`admin/passes/${passId}/status`, {
      json: { sale_status: saleStatus },
    })
    .json<PassActionResponse>()
}

export async function getApiErrorMessage(error: unknown): Promise<string> {
  if (error instanceof HTTPError) {
    try {
      const body = await error.response.json<ApiErrorResponse>()
      return body.message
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
