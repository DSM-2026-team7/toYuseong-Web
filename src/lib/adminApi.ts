import { HTTPError } from "ky"
import type {
  ApiErrorResponse,
  ApplicationDetail,
  ApplicationFilter,
  ApplicationsResponse,
  ChangePasswordResponse,
  DashboardResponse,
  LoginResponse,
  PassesResponse,
  PassPayload,
  PassSaleStatus,
  SettlementDetail,
  SettlementsResponse,
} from "../types/admin"
import { apiClient } from "./apiClient"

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

export async function getDashboard(): Promise<DashboardResponse> {
  return apiClient.get("admin/dashboard").json<DashboardResponse>()
}

export async function getApplications(status: ApplicationFilter): Promise<ApplicationsResponse> {
  return apiClient
    .get("admin/applications", {
      searchParams: { status },
    })
    .json<ApplicationsResponse>()
}

export async function getApplicationDetail(applicationId: number): Promise<ApplicationDetail> {
  return apiClient.get(`admin/applications/${applicationId}`).json<ApplicationDetail>()
}

export async function approveApplication(applicationId: number): Promise<void> {
  await apiClient.post(`admin/applications/${applicationId}/approve`)
}

export async function rejectApplication(applicationId: number, reason: string): Promise<void> {
  await apiClient.post(`admin/applications/${applicationId}/reject`, {
    json: { reason },
  })
}

export async function getSettlements(year: number, month: number): Promise<SettlementsResponse> {
  return apiClient
    .get("admin/settlements", {
      searchParams: { month, year },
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
): Promise<void> {
  await apiClient.post(`admin/settlements/${storeId}/process`, {
    searchParams: { month, year },
  })
}

export async function getPasses(): Promise<PassesResponse> {
  return apiClient.get("admin/passes").json<PassesResponse>()
}

export async function createPass(payload: PassPayload): Promise<void> {
  await apiClient.post("admin/passes", { json: payload })
}

export async function updatePassStatus(passId: number, saleStatus: PassSaleStatus): Promise<void> {
  await apiClient.patch(`admin/passes/${passId}/status`, {
    json: { sale_status: saleStatus },
  })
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
