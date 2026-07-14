# 유성으로 — 디자인 시스템

동네 상권용 쿠폰/스탬프 서비스의 디자인 시스템. **티켓(입장권) 메타포**를 척추로 삼는다:
쿠폰은 절취선·노치·시리얼을 가진 물리적 티켓처럼 보이고, 스탬프는 도장 찍는 촉감으로 적립된다.

> 소스 오브 트루스는 사용자가 제공한 스펙 문서. 이 저장소는 그 스펙을 CSS 토큰 + 컴포넌트로 구현한 것.

---

## 대원칙 (AI 생성물처럼 안 보이게 하는 가드레일)
1. **쿨 중립 베이스 + 웜은 포인트로만.** 배경·카드·텍스트·티켓 크롬은 전부 쿨 뉴트럴. 웜(테라코타)은 주요 버튼에만, 앰버는 시간제한 신호에만.
2. **색은 보조 신호.** 쿠폰 타입은 색으로만 구분하지 않는다 — 항상 영문 라벨(STAMP / PERCENT / TIME…) + 아이콘 동반. 그레이스케일·색맹에서도 구분.
3. **테라코타는 '주요 액션' 한 역할만.** 시간제한 = 앰버, 사용완료 = 잉크 그레이. 빨강 재사용 금지.
4. **텍스처는 최소.** 노이즈 ≤ 3%, 스탬프 잉크만 살짝 거칠게.
5. **저채도지만 뭉개지지 않게.** 대비 확보.

## 타이포 핵심 룰
- 크롬(영문 라벨) = IBM Plex Sans Condensed · 대문자 + 자간
- 값/숫자/시리얼/카운트다운 = IBM Plex Mono
- 콘텐츠(한글) = Pretendard

---

## 파일 인덱스
- `styles.css` — DS 엔트리포인트 (@import 목록만). consumers는 이 파일만 링크.
- `tokens/`
  - `fonts.css` — 웹폰트 3종 (현재 CDN 호스팅)
  - `colors.css` — 컬러 토큰 (neutral / primary / coupon / semantic)
  - `typography.css` — 폰트 패밀리 + 타입 스케일 (leading·tracking·tabular)
  - `spacing.css` — 스페이싱 · 라운드 · 보더
  - `material.css` — 페이퍼 그레인 · 스탬프 잉크 · 엘리베이션 램프(1개)
  - `motion.css` — duration(120/200/320) · easing(standard·spring)
- `guidelines/`
  - `tokens.html` — **토큰 오버뷰 페이지** (색·타이포·스페이싱 한눈에, 리뷰용)
  - `colors-*.html`, `type-*.html`, `space-*.html`, `material.html`, `motion.html` — Design System 탭용 스펙 카드 (`@dsCard`)
- `components/ticket/`
  - `Ticket.dc.html` — 티켓 프리미티브. prop: `variant`(stamp·percent·fixed·time·pass) × `state`(normal·selected·used·expired) + 콘텐츠/값/`metaWarn`
  - `Ticket States.dc.html` — stamp × 4 state 쇼케이스
  - `Ticket Variants.dc.html` — 5 variant 쇼케이스
  - `StampProgress.dc.html` — 스탬프 진행(도트 4상태 + 도장 하강 모션)
  - `Controls.dc.html` — 공유 컨트롤 기준: 버튼 3위계(default·press·disabled·loading) · 칩(선택/비선택·스크롤 페이드) · 폼(인풋·셀렉트·라디오·토글·숫자패드·에러·조건부 잠금)
  - `Navigation.dc.html` — 공유 크롬 기준: 하단 탭바(소비자·자영업자 5탭 + QR 부양) · 헤더(루트/상세) · 서브탭 · 리스트 로우(날짜 그룹·정보행)
  - `Feedback.dc.html` — 피드백·시스템 기준: 스탬프 진행(4상태) · 토스트 3톤(success·warning·error) · 스켈레톤(카드·리스트·상세) · 빈 상태(쿠폰함·탐색·이용내역·패스)
  - `Icons.dc.html` — 아이콘 세트 기준: Lucide 라인 한 벌 · stroke 1.75 · round · fill 금지 · 사이즈 16/20/24/32 · 개념별 글리프(QR·쿠폰·스탬프·패스·매장·마이·필터·알림 등)
  - `Stamp Progress Demo.dc.html` — 적립→완성→쿠폰 전환 데모
  - `Home.dc.html` — **소비자 홈** (지도 GPS·마커 + 매장 검색 + 지역/전체 쿠폰 탭 + 위치 권한 거부 대체)
  - `Store Detail.dc.html` — **매장 상세** (사진·정보(위치/전화) + 발급 쿠폰 + 스탬프 진행/미시작/미운영)
  - `My Coupons.dc.html` — 쿠폰함 (탭: 보유 쿠폰[진행 중 스탬프 → 보유 쿠폰] / 사용 기록[쿠폰+패스] · 만료 회색+삭제 · 빈)
  - `Coupon Manage.dc.html` — 자영업자 쿠폰 관리 · 삭제/발급중단. 규칙: 받은 사람 없으면 삭제, 있으면 발급 중단만 (둘 다 되돌릴 수 없어 재생성 필요). 8프레임(목록 · ⋯없음/있음 · 삭제확인 · 보유자 · 중단됨 · 삭제완료 · 사용이력)
  - `Admin Console.dc.html` — 유성구청 직원용 **데스크톱** 관리자 웹 (사이드바 대시보드/정산/가맹점/패스 + 상단바 계정 + 현황 카드 mono + 최근 활동 테이블). 동일 토큰·라이트 온리, accent는 정산액 지표에만
  - `Admin Merchant Review.dc.html` — 관리자 웹 · 가맹점 심사 (대기/승인/반려 탭 + 목록 테이블 + 우측 상세 패널 + 승인/반려). 5프레임(목록+상세 · 대기0 empty · 반려사유 모달 · 처리완료 토스트 · 상세 로딩)
  - `Admin Settlement.dc.html` — 관리자 웹 · 정산 관리 (패스 사용 할인 차액=구청 보전, 쿠폰 제외). 기간/가맹점 필터 + 요약카드(보전액 accent) + 가맹점별 테이블 + 개별 거래 드릴다운. 5프레임(목록 · empty · 처리중 · 완료토스트 · 드릴다운)
  - `Admin Pass Manage.dc.html` — 관리자 웹 · 패스 상품·가격 관리 (목록 테이블 + 등록/편집 폼 · 기간권 30/60/90일 가격 mono · 판매상태 토글 + pass Ticket 소비자 프리뷰). 5프레임(목록 · empty · 폼 · 유효성에러 · 저장토스트)
  - `Admin Login.dc.html` — 관리자 웹 · 발급형 로그인 (중앙 카드 · 회원가입/소셜/재설정 없음). 로그인 5프레임(기본·입력에러·인증실패·로딩·계정잠금) + 최초 로그인 비밀번호 변경 4프레임(폼·에러·로딩·완료→대시보드)
  - `Admin Login.dc.html` — 관리자 웹 · 발급형 로그인 (중앙 카드 · 회원가입/소셜/재설정 없음). 로그인 5프레임(기본·입력에러·인증실패·로딩·계정잠금) + 최초 로그인 비밀번호 변경 4프레임(폼·에러·로딩·완료→대시보드)

## 기능 명세 반영 (2026.07.15)
> 새 기능명세서(소비자·사장님·유성구청)를 1순위 기준으로 정렬. 명세에 없는 요소는 넣지 않음.
- 전역: **다크/라이트 모드 제거**(라이트 온리), 사장님 등록·심사·상세에서 **카테고리·영업시간 필드 제거**, 소비자 하단탭 1번 매장→홈.
- 소비자: `Home`(지도+검색+지역/전체, `Discover Coupons` 대체)·`Store Detail` 신규, `Login` 역할선택·위치권한 추가, `My Coupons` 보유/사용기록 탭, `My Page` 프로필·역할전환·로그아웃로 재구성, `Benefit Select` 패스/쿠폰 동시 적용, `Pass Market` 누적잔여.
- 사장님: `Merchant Dashboard` 정산 위젯+스탬프 설정 버튼, `Issue Coupon` 쿠폰명 추가·STAMP 유형 제거, `QR Generate` 스탬프 미운영/기준금액 미달 처리, `Stamp Setup`·`Merchant My Page` 신규.
- 관리자: 사이드바 `홈/매장/패스/정산`, 대시보드 위젯 2개(심사 대기 매장 수·정산 예정 총액), 심사 상세 주소 추가·카테고리/영업시간 제거.

## 진행 상태
- [x] **Phase 1 — 스타일 토큰** (색 · 타이포 · 스페이싱 스와치)
- [x] **Phase 2 — `<Ticket>` 프리미티브** (5 variant × 4 state)
- [x] **Phase 3 — 스탬프 진행 컴포넌트** (도장 하강 모션 포함)
- [x] **화면 — 내 쿠폰함 · 쌩 탐색** (앱 셸 재사용 + 각 4 상태 프레임)
- [x] **머티리얼·모션 토큰** (그레인 ≤3% · 스탬프 잉크 · 엘리베이션 램프 1개 · duration/easing) — 토큰만, 적용은 P1·P5
- [ ] (이후) 씰 잉크 텍스처 강도 조정(Phase 6), 쿠폰 상세 등 나머지 화면

## CAVEAT
- 폰트는 CDN에서 로드 중. 오프라인/셀프호스팅이 필요하면 woff2를 `assets/`로 내려받아 `tokens/fonts.css`의 `@import`를 `@font-face`로 교체할 것.
- CONTENT FUNDAMENTALS / VISUAL FOUNDATIONS / ICONOGRAPHY 심화 문서는 컴포넌트 단계에서 확장 예정.
