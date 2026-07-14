import { create } from "zustand"
import { clearAuthToken, readAuthToken, writeAuthToken } from "../lib/authToken"

type SessionState = {
  readonly adminId: number | null
  readonly mustChangePassword: boolean
  readonly staffName: string
  readonly token: string | null
  readonly clearSession: () => void
  readonly setSession: (session: AdminSession) => void
  readonly setStaffName: (staffName: string) => void
  readonly updateToken: (token: string) => void
}

type AdminSession = {
  readonly adminId: number
  readonly mustChangePassword: boolean
  readonly staffName: string
  readonly token: string
}

export const useSessionStore = create<SessionState>((set) => ({
  adminId: null,
  clearSession: () => {
    clearAuthToken()
    set({
      adminId: null,
      mustChangePassword: false,
      staffName: "유성구청 담당자",
      token: null,
    })
  },
  mustChangePassword: false,
  setSession: (session) => {
    writeAuthToken(session.token)
    set({
      adminId: session.adminId,
      mustChangePassword: session.mustChangePassword,
      staffName: session.staffName,
      token: session.token,
    })
  },
  setStaffName: (staffName) => set({ staffName }),
  staffName: "유성구청 담당자",
  token: readAuthToken(),
  updateToken: (token) => {
    writeAuthToken(token)
    set({ mustChangePassword: false, token })
  },
}))
