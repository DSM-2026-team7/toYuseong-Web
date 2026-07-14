import type { ReactNode } from "react"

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
  readonly tone?: "default" | "accent" | "warning" | "success"
}

type StatusPillProps = {
  readonly children: ReactNode
  readonly tone: "neutral" | "warning" | "success" | "error" | "accent"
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
