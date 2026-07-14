import type { ReactNode } from "react"
import { AlertIcon, BrandMarkIcon, CheckIcon, InfoIcon, LockIcon, XIcon } from "./AuthIcons"

type AuthFrameProps = {
  readonly children: ReactNode
}

type AuthCardProps = {
  readonly children: ReactNode
}

type AuthFieldProps = {
  readonly error?: string | undefined
  readonly label: string
  readonly name: string
  readonly onChange: (value: string) => void
  readonly placeholder: string
  readonly type?: "text" | "password" | undefined
  readonly value: string
}

type AuthAlertProps = {
  readonly children: ReactNode
  readonly tone: "error" | "warning"
}

type AuthButtonProps = {
  readonly children: ReactNode
  readonly disabled?: boolean
  readonly loading?: boolean
}

type PasswordRuleProps = {
  readonly met: boolean
  readonly label: string
}

export function AuthFrame({ children }: AuthFrameProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-[var(--surface-sunken)] p-5 text-[var(--ink)] lg:p-10">
      <section className="relative flex min-h-[calc(100dvh-40px)] w-full max-w-[1440px] items-center justify-center overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--bg)] p-5 lg:min-h-[880px]">
        <div className="pointer-events-none absolute inset-0 opacity-[var(--grain-opacity)] [background-image:var(--grain-svg)] [background-size:var(--grain-tile)]" />
        <div className="relative z-10 w-full">{children}</div>
      </section>
    </main>
  )
}

export function AuthCard({ children }: AuthCardProps) {
  return (
    <div className="mx-auto w-full max-w-[400px] rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[0_12px_32px_rgba(35,41,43,.10)] sm:p-9">
      {children}
    </div>
  )
}

export function AuthBrandHeader({
  description,
  icon = "ticket",
  title,
}: {
  readonly description: string
  readonly icon?: "ticket" | "lock"
  readonly title: string
}) {
  return (
    <div className="mb-[26px] flex flex-col items-center text-center">
      <div
        className={`mb-[14px] flex size-11 items-center justify-center rounded-[11px] ${
          icon === "ticket"
            ? "bg-[var(--primary)] text-[var(--primary-fg)]"
            : "bg-[var(--surface-sunken)] text-[var(--primary)]"
        }`}
      >
        {icon === "ticket" ? <BrandMarkIcon /> : <LockIcon />}
      </div>
      <h1 className="m-0 font-bold text-[19px] text-[var(--ink)] leading-[var(--leading-heading)] tracking-[var(--tracking-heading)]">
        {title}
      </h1>
      <p className="mt-[5px] mb-0 text-[13px] leading-[19px] text-[var(--ink-muted)]">
        {description}
      </p>
    </div>
  )
}

export function AuthField({
  error,
  label,
  name,
  onChange,
  placeholder,
  type = "text",
  value,
}: AuthFieldProps) {
  const fieldId = `auth-${name}`

  return (
    <div className="mb-4">
      <label
        className="mb-[7px] block font-semibold text-[13px] text-[var(--ink)]"
        htmlFor={fieldId}
      >
        {label}
      </label>
      <span
        className={`flex h-12 items-center rounded-[10px] border bg-[var(--surface)] px-[14px] ${
          error === undefined ? "border-[var(--border)]" : "border-[1.5px] border-[var(--error)]"
        }`}
      >
        <input
          className="min-w-0 flex-1 border-none bg-transparent text-[15px] text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)]"
          id={fieldId}
          name={name}
          onChange={(event) => onChange(event.currentTarget.value)}
          placeholder={placeholder}
          type={type}
          value={value}
        />
      </span>
      {error === undefined ? null : <FieldError>{error}</FieldError>}
    </div>
  )
}

export function AuthAlert({ children, tone }: AuthAlertProps) {
  const toneClass =
    tone === "error"
      ? "bg-[var(--error-bg)] text-[var(--error)]"
      : "bg-[var(--coupon-time-bg)] text-[var(--warning)]"

  return (
    <div
      className={`mb-[18px] flex items-start gap-2 rounded-[10px] px-[13px] py-[11px] ${toneClass}`}
    >
      {tone === "error" ? <AlertIcon /> : <LockIcon />}
      <p className="m-0 text-[13px] font-medium leading-[18px]">{children}</p>
    </div>
  )
}

export function AuthButton({ children, disabled = false, loading = false }: AuthButtonProps) {
  return (
    <button
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-btn)] border-none bg-[var(--primary)] font-semibold text-[15px] text-[var(--primary-fg)] transition-colors duration-[var(--duration-fast)] hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:bg-[var(--surface-sunken)] disabled:text-[var(--ink-faint)]"
      disabled={disabled || loading}
      type="submit"
    >
      {loading ? (
        <span className="size-4 animate-spin rounded-full border-2 border-[rgba(251,252,251,.4)] border-t-[var(--primary-fg)]" />
      ) : null}
      {children}
    </button>
  )
}

export function PasswordRule({ label, met }: PasswordRuleProps) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`flex size-[17px] flex-none items-center justify-center rounded-full ${
          met
            ? "bg-[var(--success)] text-[var(--surface)]"
            : "bg-[var(--error)] text-[var(--surface)]"
        }`}
      >
        {met ? <CheckIcon /> : <XIcon />}
      </span>
      <span className={`text-[13px] ${met ? "text-[var(--ink-muted)]" : "text-[var(--error)]"}`}>
        {label}
      </span>
    </div>
  )
}

export function AuthInfoNote({ children }: { readonly children: ReactNode }) {
  return (
    <div className="mt-[22px] flex items-start gap-[7px] border-[var(--border)] border-t pt-5 text-[12px] leading-[18px] text-[var(--ink-faint)]">
      <InfoIcon />
      <p className="m-0">{children}</p>
    </div>
  )
}

function FieldError({ children }: { readonly children: ReactNode }) {
  return <div className="mt-1.5 font-medium text-[12px] text-[var(--error)]">{children}</div>
}
