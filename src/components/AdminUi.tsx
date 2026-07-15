import type { ReactNode } from "react"
import type { StatusTone } from "../types/admin"

type PageHeaderProps = {
  readonly eyebrow: string
  readonly title: string
  readonly description: string
  readonly action?: ReactNode
}

type StatCardProps = {
  readonly label: string
  readonly value: string
  readonly caption: string
  readonly tone?: "default" | "accent" | "warning" | "success" | "error"
}

type StatusPillProps = {
  readonly children: ReactNode
  readonly tone: StatusTone
}

type RowActionButtonProps = {
  readonly children: ReactNode
  readonly disabled?: boolean
  readonly onClick: () => void
  readonly tone?: "default" | "danger"
}

type TabButtonProps = {
  readonly active: boolean
  readonly children: ReactNode
  readonly onClick: () => void
}

type PageStateProps = {
  readonly children: ReactNode
  readonly tone?: "neutral" | "error"
}

const statusToneClass = {
  neutral: "bg-[var(--coupon-pass-bg)] text-[var(--coupon-pass)]",
  warning: "bg-[var(--coupon-time-bg)] text-[var(--warning)]",
  success: "bg-[var(--coupon-stamp-bg)] text-[var(--success)]",
  error: "bg-[var(--error-bg)] text-[var(--error)]",
  accent: "bg-[var(--accent-tint)] text-[var(--accent)]",
} as const

const statToneClass = {
  default: "text-[var(--ink)]",
  accent: "text-[var(--accent)]",
  warning: "text-[var(--warning)]",
  success: "text-[var(--success)]",
  error: "text-[var(--error)]",
} as const

export function PageHeader({ eyebrow, title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="mb-1 font-[var(--font-cond)] font-semibold text-[12px] text-[var(--primary)] uppercase tracking-[.1em]">
          {eyebrow}
        </p>
        <h1 className="m-0 font-bold text-[24px] text-[var(--ink)] leading-[1.3] tracking-[-.01em]">
          {title}
        </h1>
        <p className="mt-1 text-[14px] text-[var(--ink-muted)]">{description}</p>
      </div>
      {action}
    </div>
  )
}

export function StatCard({ label, value, caption, tone = "default" }: StatCardProps) {
  return (
    <article className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="text-[13px] text-[var(--ink-muted)]">{label}</div>
      <div
        className={`mt-2 font-[var(--font-mono)] font-medium text-[30px] tracking-[-.01em] ${statToneClass[tone]}`}
      >
        {value}
      </div>
      <div className="mt-2 text-[12px] text-[var(--ink-faint)]">{caption}</div>
    </article>
  )
}

export function StatusPill({ children, tone }: StatusPillProps) {
  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-[3px] font-semibold text-[12px] ${statusToneClass[tone]}`}
    >
      {children}
    </span>
  )
}

export function TableShell({ children }: { readonly children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)]">
      <table className="w-full border-collapse">{children}</table>
    </div>
  )
}

export function TableHeadCell({ children }: { readonly children: ReactNode }) {
  return (
    <th className="px-5 py-3 text-left font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.06em]">
      {children}
    </th>
  )
}

export function RowActionButton({
  children,
  disabled = false,
  onClick,
  tone = "default",
}: RowActionButtonProps) {
  const toneClass =
    tone === "danger"
      ? "border-[var(--error-bg)] text-[var(--error)] hover:bg-[var(--error-bg)]"
      : "border-[var(--border)] text-[var(--ink-muted)] hover:bg-[var(--surface-sunken)] hover:text-[var(--ink)]"

  return (
    <button
      className={`rounded-md border px-2.5 py-1 font-semibold text-[12px] transition-colors duration-[var(--duration-fast)] disabled:cursor-not-allowed disabled:opacity-40 ${toneClass}`}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )
}

export function TabButton({ active, children, onClick }: TabButtonProps) {
  return (
    <button
      className={`rounded-full px-3.5 py-2 font-semibold text-[13px] transition-colors duration-[var(--duration-fast)] ${
        active
          ? "bg-[var(--primary)] text-[var(--primary-fg)]"
          : "bg-[var(--surface)] text-[var(--ink-muted)] hover:bg-[var(--surface-sunken)] hover:text-[var(--ink)]"
      }`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  )
}

export function PageState({ children, tone = "neutral" }: PageStateProps) {
  const toneClass =
    tone === "error"
      ? "border-[var(--error-bg)] bg-[var(--error-bg)] text-[var(--error)]"
      : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)]"

  return (
    <div className={`rounded-[var(--radius-card)] border p-5 text-[14px] ${toneClass}`}>
      {children}
    </div>
  )
}

export function DetailCard({ children }: { readonly children: ReactNode }) {
  return (
    <aside className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-5">
      {children}
    </aside>
  )
}

export function DetailField({
  label,
  value,
}: {
  readonly label: string
  readonly value: ReactNode
}) {
  return (
    <div className="border-[var(--border)] border-t py-3 first:border-t-0 first:pt-0 last:pb-0">
      <div className="font-[var(--font-cond)] font-semibold text-[11px] text-[var(--ink-faint)] uppercase tracking-[.06em]">
        {label}
      </div>
      <div className="mt-1 text-[14px] text-[var(--ink)]">{value}</div>
    </div>
  )
}
