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
  PasswordRule,
} from "../components/AuthUi"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { changeAdminPassword, getApiErrorMessage } from "../lib/adminApi"
import { useSessionStore } from "../stores/sessionStore"

type PasswordForm = {
  readonly password: string
  readonly confirmation: string
}

const emptyPasswordForm: PasswordForm = {
  confirmation: "",
  password: "",
}

export function PasswordChangePage() {
  useDocumentTitle("비밀번호 변경 · toYuseong 관리자")
  const navigate = useNavigate()
  const updateToken = useSessionStore((state) => state.updateToken)
  const [form, setForm] = useState<PasswordForm>(emptyPasswordForm)
  const [message, setMessage] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState(false)
  const hasLength = form.password.length >= 4
  const matches = form.password !== "" && form.password === form.confirmation
  const confirmationError = submitted && !matches ? "비밀번호가 일치하지 않아요" : undefined
  const passwordError = submitted && !hasLength ? "비밀번호는 4자 이상이어야 해요" : undefined

  const submitPassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    setMessage("")
    if (!hasLength || !matches) {
      return
    }

    setLoading(true)
    try {
      const response = await changeAdminPassword(form.password)
      updateToken(response.token)
      setLoading(false)
      setCompleted(true)
      window.setTimeout(() => navigate("/"), 500)
    } catch (error) {
      setMessage(await getApiErrorMessage(error))
      setLoading(false)
    }
  }

  return (
    <AuthFrame>
      <AuthCard>
        {completed ? (
          <PasswordChangedPanel />
        ) : (
          <>
            <AuthBrandHeader
              description="임시 비밀번호로 로그인했어요. 새 비밀번호를 설정해주세요."
              icon="lock"
              title="비밀번호 변경"
            />
            {message === "" ? null : <AuthAlert tone="error">{message}</AuthAlert>}

            <form onSubmit={submitPassword}>
              <AuthField
                error={passwordError}
                label="새 비밀번호"
                name="password"
                onChange={(password) => setForm((current) => ({ ...current, password }))}
                placeholder="새 비밀번호"
                type="password"
                value={form.password}
              />
              <AuthField
                error={confirmationError}
                label="새 비밀번호 확인"
                name="confirmation"
                onChange={(confirmation) => setForm((current) => ({ ...current, confirmation }))}
                placeholder="다시 입력"
                type="password"
                value={form.confirmation}
              />

              <div className="mb-[22px] flex flex-col gap-2 rounded-[10px] bg-[var(--surface-sunken)] px-[14px] py-3">
                <PasswordRule label="4자 이상" met={hasLength} />
              </div>

              <AuthButton loading={loading}>{loading ? "설정 중" : "설정 완료"}</AuthButton>
            </form>

            <p className="mt-4 mb-0 text-center text-[12px] leading-[18px] text-[var(--ink-faint)]">
              발급된 계정의 임시 비밀번호를 본인 비밀번호로 바꾸는 단계예요.
            </p>
          </>
        )}
      </AuthCard>
    </AuthFrame>
  )
}

function PasswordChangedPanel() {
  return (
    <div className="flex flex-col items-center py-3 text-center">
      <div className="mb-[18px] flex size-16 items-center justify-center rounded-full bg-[var(--coupon-stamp-bg)] text-[var(--success)]">
        <svg
          aria-hidden="true"
          className="size-8"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.4"
          viewBox="0 0 24 24"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
      <h1 className="m-0 font-bold text-[20px] text-[var(--ink)]">비밀번호를 변경했어요</h1>
      <p className="mt-1.5 mb-5 text-[14px] leading-5 text-[var(--ink-muted)]">
        이제 새 비밀번호로 로그인해요.
        <br />
        대시보드로 이동하고 있어요.
      </p>
      <div className="flex items-center gap-[9px] text-[13px] text-[var(--ink-faint)]">
        <span className="size-[18px] animate-spin rounded-full border-2 border-[var(--surface-sunken)] border-t-[var(--ink-muted)]" />
        이동 중…
      </div>
    </div>
  )
}
