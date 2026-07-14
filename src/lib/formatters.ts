export function formatNumber(value: number): string {
  return new Intl.NumberFormat("ko-KR").format(value)
}

export function formatWon(value: number): string {
  return `${formatNumber(value)}원`
}
