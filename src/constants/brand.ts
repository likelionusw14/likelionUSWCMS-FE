// 동아리 정보 — 기수가 바뀌면 여기만 고친다.
// 현재 활동 기수 — 회원가입·멤버 필터 등 실제 회원 데이터에 쓰인다.
export const COHORT = 14

// 모집 중인 기수 — 홈 지원 CTA·푸터 등 대외 문구에 쓰인다.
export const RECRUIT_COHORT = 15

// 모집 지원서(구글폼) 링크 — "수원대학교 멋쟁이사자처럼 15기 지원서".
// 홍보용 QR(me-qr 단축 링크)이 가리키는 최종 주소를 직접 넣는다(단축 서비스 만료와 무관하게 동작).
export const APPLY_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSf5Gs6H2KucTcnKmwPt45V6vymyHeLEM9dIOVXPfYZZVjDrlg/viewform'

export const BRAND_NAME = 'LIKELION USW'

export const BRAND_TAGLINE = `수원대학교 멋쟁이사자처럼 ${RECRUIT_COHORT}기`
