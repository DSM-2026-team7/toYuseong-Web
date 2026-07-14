import { PageHeader, StatCard, StatusPill, TableHeadCell, TableShell } from "../components/AdminUi"
import { AdminPageHeaderAction, AppShell } from "../components/AppShell"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

const merchantRows = [
  {
    name: "봉명 김밥천국",
    owner: "박민수",
    area: "봉명동",
    submittedAt: "07/14 11:20",
    documents: "사업자등록증 · 통장사본",
    status: "심사 대기",
    tone: "warning",
  },
  {
    name: "궁동 문구센터",
    owner: "이하늘",
    area: "궁동",
    submittedAt: "07/13 16:42",
    documents: "사업자등록증 보완 필요",
    status: "보완 요청",
    tone: "accent",
  },
  {
    name: "노은 반찬가게",
    owner: "최유진",
    area: "노은동",
    submittedAt: "07/12 09:05",
    documents: "서류 확인 완료",
    status: "승인 완료",
    tone: "success",
  },
] as const

export function MerchantReviewPage() {
  useDocumentTitle("가맹점 심사 · toYuseong 관리자")

  return (
    <AppShell>
      <PageHeader
        action={<AdminPageHeaderAction label="신규 신청 5건" />}
        description="유성구 지역 상권 쿠폰에 참여할 가맹점 신청을 검토합니다."
        eyebrow="Merchant Review"
        title="가맹점 심사"
      />

      <section className="mb-7 grid gap-4 md:grid-cols-3">
        <StatCard caption="오늘 접수 +2" label="심사 대기" tone="warning" value="5곳" />
        <StatCard caption="평균 처리 1.4일" label="이번 주 승인" tone="success" value="18곳" />
        <StatCard caption="서류 미비 중심" label="보완 요청" tone="accent" value="3곳" />
      </section>

      <TableShell>
        <thead className="bg-[var(--surface-sunken)]">
          <tr>
            <TableHeadCell>가맹점</TableHeadCell>
            <TableHeadCell>대표자</TableHeadCell>
            <TableHeadCell>행정동</TableHeadCell>
            <TableHeadCell>접수</TableHeadCell>
            <TableHeadCell>서류</TableHeadCell>
            <TableHeadCell>상태</TableHeadCell>
          </tr>
        </thead>
        <tbody>
          {merchantRows.map((row) => (
            <tr className="border-[var(--border)] border-t" key={row.name}>
              <td className="whitespace-nowrap px-5 py-[13px] font-semibold text-[14px] text-[var(--ink)]">
                {row.name}
              </td>
              <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">{row.owner}</td>
              <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">{row.area}</td>
              <td className="px-5 py-[13px] font-[var(--font-mono)] text-[13px] text-[var(--ink-muted)]">
                {row.submittedAt}
              </td>
              <td className="px-5 py-[13px] text-[14px] text-[var(--ink-muted)]">
                {row.documents}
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
