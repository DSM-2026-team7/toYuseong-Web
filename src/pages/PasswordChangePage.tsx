import type { FormEvent } from "react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  AuthBrandHeader,
  AuthButton,
  AuthCard,
  AuthField,
  AuthFrame,
  PasswordRule,
} from "../components/AuthUi"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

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
  const [form, setForm] = useState<PasswordForm>(emptyPasswordForm)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState(false)
  const hasLength = form.password.length >= 8
  const hasCombination = /[A-Za-z]/.test(form.password) && /\d/.test(form.password)
  const matches = form.password !== "" && form.password === form.confirmation
  const confirmationError = submitted && !matches ? "비밀번호가 일치하지 않아요" : undefined
  const passwordError =
    submitted && (!hasLength || !hasCombination) ? "비밀번호 규칙을 확인해주세요" : undefined

  const submitPassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    if (!hasLength || !hasCombination || !matches) {
      return
    }

    setLoading(true)
    window.setTimeout(() => {
      setLoading(false)
      setCompleted(true)
      window.setTimeout(() => navigate("/"), 500)
    }, 250)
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
                <PasswordRule label="8자 이상" met={hasLength} />
                <PasswordRule label="영문 · 숫자 조합" met={hasCombination} />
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
