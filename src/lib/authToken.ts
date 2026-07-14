const authTokenKey = "toyuseong.admin.token"

export function readAuthToken(): string | null {
  return window.localStorage.getItem(authTokenKey)
}

export function writeAuthToken(token: string): void {
  window.localStorage.setItem(authTokenKey, token)
}

export function clearAuthToken(): void {
  window.localStorage.removeItem(authTokenKey)
}
