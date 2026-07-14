import ky from "ky"
import { readAuthToken } from "./authToken"

const { VITE_API_BASE_URL: apiBaseUrl = "https://toyuseong-be.onrender.com" } = import.meta.env

export const apiClient = ky.create({
  prefix: apiBaseUrl,
  hooks: {
    beforeRequest: [
      ({ request }) => {
        const token = readAuthToken()
        if (token !== null) {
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
