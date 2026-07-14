import { PageHeader, StatCard, StatusPill, TableHeadCell, TableShell } from "../components/AdminUi"
import { AdminPageHeaderAction, AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

const passRows = [
  {
    name: "점심 상권 패스",
    benefit: "5회 사용 시 3,000원 쿠폰",
    period: "07/01 - 07/31",
    issued: "1,240",
    used: "824",
    status: "운영 중",
    tone: "success",
  },
  {
    name: "온천 관광 패스",
    benefit: "제휴 매장 10% 할인",
    period: "07/15 - 08/31",
    issued: "360",
    used: "0",
    status: "예약",
    tone: "warning",
  },
  {
    name: "전통시장 장보기 패스",
    benefit: "누적 30,000원 이상 5,000원",
    period: "06/01 - 06/30",
    issued: "980",
    used: "912",
    status: "종료",
    tone: "neutral",
  },
] as const

export function PassManagePage() {
  useDocumentTitle("패스 관리 · toYuseong 관리자")

  return (
    <AppShell>
      <PageHeader
        action={<AdminPageHeaderAction label="패스 만들기" />}
        description="기간형 패스와 반복 방문 혜택을 발급하고 운영 상태를 확인합니다."
        eyebrow="Pass Manage"
        title="패스 관리"
      />

      <section className="mb-7 grid gap-4 md:grid-cols-3">
        <StatCard caption="예약 1개 포함" label="운영 패스" tone="success" value="2개" />
        <StatCard caption="누적 발급량" label="발급된 패스" value="2,580장" />
        <StatCard caption="이번 달 사용률 66.2%" label="사용 완료" tone="accent" value="1,736건" />
      </section>

      <TableShell>
        <thead className="bg-[var(--surface-sunken)]">
          <tr>
            <TableHeadCell>패스명</TableHeadCell>
            <TableHeadCell>혜택</TableHeadCell>
            <TableHeadCell>기간</TableHeadCell>
            <TableHeadCell>발급</TableHeadCell>
            <TableHeadCell>사용</TableHeadCell>
            <TableHeadCell>상태</TableHeadCell>
          </tr>
        </thead>
        <tbody>
          {passRows.map((row) => (
            <tr className="border-[var(--border)] border-t" key={row.name}>
              <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
                {row.name}
              </td>
              <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">{row.benefit}</td>
              <td className="whitespace-nowrap px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
                {row.period}
              </td>
              <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                {row.issued}
              </td>
              <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink)]">
                {row.used}
              </td>
              <td className="px-5 py-[13px]">
                <StatusPill tone={row.tone}>{row.status}</StatusPill>
              </td>
            </tr>
          ))}
        </tbody>
      </TableShell>
    </AppShell>
  )
}
