import ky from "ky"

const { VITE_API_BASE_URL: apiBaseUrl = "/api" } = import.meta.env

export const apiClient = ky.create({
  prefix: apiBaseUrl,
  timeout: 10_000,
  retry: {
    limit: 1,
    methods: ["get"],
    statusCodes: [408, 429, 500, 502, 503, 504],
  },
})
