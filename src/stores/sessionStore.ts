import { create } from "zustand"

type SessionState = {
  readonly staffName: string
  readonly setStaffName: (staffName: string) => void
}

export const useSessionStore = create<SessionState>((set) => ({
  staffName: "유성구청 담당자",
  setStaffName: (staffName) => set({ staffName }),
}))
