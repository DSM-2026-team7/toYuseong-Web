import ky from "ky"
import { readAuthToken } from "./authToken"

const defaultApiBaseUrl = "https://toyuseong-be.onrender.com"
const { VITE_API_BASE_URL: apiBaseUrl = defaultApiBaseUrl } = import.meta.env
const productionApiOrigin = new URL(defaultApiBaseUrl).origin

function canReceiveAdminToken(requestUrl: string): boolean {
  const { hostname, origin, protocol } = new URL(requestUrl)

  if (origin === productionApiOrigin) {
    return true
  }

  return protocol === "http:" && (hostname === "localhost" || hostname === "127.0.0.1")
}

export const apiClient = ky.create({
  prefix: apiBaseUrl,
  hooks: {
    afterResponse: [
      async ({ response }) => {
        if (response.status !== 403) {
          return response
        }
        const body: unknown = await response
          .clone()
          .json()
          .catch((error: unknown) => {
            if (error instanceof Error) {
              return null
            }
            throw error
          })
        if (isPasswordChangeRequired(body) && window.location.pathname !== "/password-change") {
          window.location.assign("/password-change")
        }
        return response
      },
    ],
    beforeRequest: [
      ({ request }) => {
        const token = readAuthToken()
        if (token !== null && canReceiveAdminToken(request.url)) {
          request.headers.set("Authorization", `Bearer ${token}`)
        }
      },
    ],
  },
  timeout: 10_000,
  retry: {
    limit: 1,
    methods: ["get"],
    statusCodes: [408, 429, 500, 502, 503, 504],
  },
})

function isPasswordChangeRequired(body: unknown): boolean {
  if (typeof body !== "object" || body === null) {
    return false
  }
  if (hasPasswordChangeError(body)) {
    return true
  }
  return "detail" in body && hasPasswordChangeError(body.detail)
}

function hasPasswordChangeError(value: unknown): boolean {
  return (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    value.error === "password_change_required"
  )
}
