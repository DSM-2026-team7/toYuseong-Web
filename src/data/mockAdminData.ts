import type { CommercePass, MerchantReview, Settlement } from "../types/admin"

export const initialMerchants: readonly MerchantReview[] = [
  {
    id: "merchant-bongmyeong-kimbap",
    name: "봉명 김밥천국",
    owner: "박민수",
    area: "봉명동",
    submittedAt: "07/14 11:20",
    documents: "사업자등록증 · 통장사본",
    status: "심사 대기",
  },
  {
    id: "merchant-gungdong-stationery",
    name: "궁동 문구센터",
    owner: "이하늘",
    area: "궁동",
    submittedAt: "07/13 16:42",
    documents: "사업자등록증 보완 필요",
    status: "보완 요청",
  },
  {
    id: "merchant-noeun-side-dish",
    name: "노은 반찬가게",
    owner: "최유진",
    area: "노은동",
    submittedAt: "07/12 09:05",
    documents: "서류 확인 완료",
    status: "승인 완료",
  },
] as const

export const initialSettlements: readonly Settlement[] = [
  {
    id: "settlement-coffee-202607w1",
    store: "동네커피 유성점",
    period: "07/01 - 07/07",
    coupons: 184,
    requested: 1_240_000,
    payout: 1_116_000,
    status: "승인 대기",
  },
  {
    id: "settlement-snack-202607w1",
    store: "우리분식",
    period: "07/01 - 07/07",
    coupons: 96,
    requested: 620_000,
    payout: 558_000,
    status: "검토 중",
  },
  {
    id: "settlement-stationery-202606w4",
    store: "궁동 문구센터",
    period: "06/24 - 06/30",
    coupons: 52,
    requested: 318_000,
    payout: 286_200,
    status: "지급 완료",
  },
] as const

export const initialPasses: readonly CommercePass[] = [
  {
    id: "pass-lunch-local",
    name: "점심 상권 패스",
    benefit: "5회 사용 시 3,000원 쿠폰",
    period: "07/01 - 07/31",
    issued: 1240,
    used: 824,
    status: "운영 중",
  },
  {
    id: "pass-hot-spring",
    name: "온천 관광 패스",
    benefit: "제휴 매장 10% 할인",
    period: "07/15 - 08/31",
    issued: 360,
    used: 0,
    status: "예약",
  },
  {
    id: "pass-market",
    name: "전통시장 장보기 패스",
    benefit: "누적 30,000원 이상 5,000원",
    period: "06/01 - 06/30",
    issued: 980,
    used: 912,
    status: "종료",
  },
] as const
