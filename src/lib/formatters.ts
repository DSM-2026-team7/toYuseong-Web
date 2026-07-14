export function formatNumber(value: number): string {
  return new Intl.NumberFormat("ko-KR").format(value)
}

export function formatWon(value: number): string {
  return `${formatNumber(value)}원`
}

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("ko-KR", {
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    month: "2-digit",
  }).format(new Date(value))
}
