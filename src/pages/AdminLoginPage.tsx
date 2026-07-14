import type { FormEvent } from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  AuthAlert,
  AuthBrandHeader,
  AuthButton,
  AuthCard,
  AuthField,
  AuthFrame,
  AuthInfoNote,
} from "../components/AuthUi"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { useSessionStore } from "../stores/sessionStore"

type LoginStatus = "idle" | "authError" | "locked" | "loading"

type LoginForm = {
  readonly loginId: string
  readonly password: string
  readonly keepSignedIn: boolean
}

const emptyLoginForm: LoginForm = {
  keepSignedIn: true,
  loginId: "",
  password: "",
}

export function AdminLoginPage() {
  useDocumentTitle("관리자 로그인 · toYuseong 관리자")
  const navigate = useNavigate()
  const setStaffName = useSessionStore((state) => state.setStaffName)
  const [form, setForm] = useState<LoginForm>(emptyLoginForm)
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<LoginStatus>("idle")
  const idError = submitted && form.loginId.trim() === "" ? "아이디를 입력해주세요" : undefined
  const passwordError =
    submitted && form.password.trim() === "" ? "비밀번호를 입력해주세요" : undefined

  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    setStatus("idle")
    if (form.loginId.trim() === "" || form.password.trim() === "") {
      return
    }
    if (form.loginId.trim().toLowerCase() === "locked") {
      setStatus("locked")
      return
    }
    if (form.password === "wrong") {
      setStatus("authError")
      return
    }

    setStatus("loading")
    window.setTimeout(() => {
      setStaffName("김주무관")
      navigate("/password-change")
    }, 250)
  }

  return (
    <AuthFrame>
      <AuthCard>
        <AuthBrandHeader description="유성구청 관리자" title="로컬 상권 쿠폰" />

        {status === "authError" ? (
          <AuthAlert tone="error">아이디 또는 비밀번호가 올바르지 않습니다.</AuthAlert>
        ) : null}
        {status === "locked" ? (
          <AuthAlert tone="warning">
            로그인 시도가 많아 잠시 잠겼어요. 잠시 후 다시 시도해주세요.
          </AuthAlert>
        ) : null}

        <form onSubmit={submitLogin}>
          <AuthField
            error={idError}
            label="아이디"
            name="loginId"
            onChange={(loginId) => setForm((current) => ({ ...current, loginId }))}
            placeholder="관리자 아이디"
            value={form.loginId}
          />
          <AuthField
            error={passwordError}
            label="비밀번호"
            name="password"
            onChange={(password) => setForm((current) => ({ ...current, password }))}
            placeholder="비밀번호"
            type="password"
            value={form.password}
          />

          <label className="mb-[22px] flex cursor-pointer items-center gap-2">
            <input
              checked={form.keepSignedIn}
              className="peer sr-only"
              onChange={(event) =>
                setForm((current) => ({ ...current, keepSignedIn: event.currentTarget.checked }))
              }
              type="checkbox"
            />
            <span className="flex size-[18px] items-center justify-center rounded-[5px] bg-[var(--primary)] text-[var(--primary-fg)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--primary)] peer-focus-visible:outline-offset-2 peer-[:not(:checked)]:border peer-[:not(:checked)]:border-[var(--border)] peer-[:not(:checked)]:bg-[var(--surface)]">
              {form.keepSignedIn ? (
                <svg
                  aria-hidden="true"
                  className="size-3"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : null}
            </span>
            <span className="text-[14px] text-[var(--ink-muted)]">로그인 상태 유지</span>
          </label>

          <AuthButton disabled={status === "locked"} loading={status === "loading"}>
            {status === "locked"
              ? "잠시 후 다시 시도"
              : status === "loading"
                ? "로그인 중"
                : "로그인"}
          </AuthButton>
        </form>

        <AuthInfoNote>
          계정은 담당 부서에서 발급합니다. 문의는{" "}
          <span className="font-semibold text-[var(--ink-muted)]">관리자</span>에게 해주세요.
        </AuthInfoNote>
      </AuthCard>
    </AuthFrame>
  )
}
