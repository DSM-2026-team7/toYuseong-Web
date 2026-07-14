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
