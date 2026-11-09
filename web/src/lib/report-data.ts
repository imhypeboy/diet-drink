// 자동 생성: docs/research/cafe-sugar-report-v2.md 표를 그대로 옮긴 값 (조사일 2026-11-09).
// 수치는 모두 '총당류'입니다. 첨가당은 어느 출처에서도 분리 표시되지 않아 값이 없습니다.
export type SourceGrade = "official" | "publicdb" | "thirdparty" | "secondary";
export interface ReportRow { brand: string; name: string; spec: string; totalG: number; kcal?: number; grade: SourceGrade; sourceUrl?: string; note?: string }
export const REPORT_BRANDS = [{"id":"mega","name":"메가MGC커피"},{"id":"compose","name":"컴포즈커피"},{"id":"starbucks","name":"스타벅스"},{"id":"hollys","name":"할리스"},{"id":"mammoth","name":"매머드커피"},{"id":"paiks","name":"빽다방"},{"id":"twosome","name":"투썸플레이스"},{"id":"ediya","name":"이디야커피"},{"id":"oozy","name":"우지커피"},{"id":"hio","name":"하이오커피"},{"id":"tenpercent","name":"텐퍼센트커피"},{"id":"banapresso","name":"바나프레소"}] as const;
export const REPORT_ROWS: ReportRow[] = [
 {
  "brand": "mega",
  "name": "할메가미숫커피",
  "spec": "ICE, 컵 591ml",
  "totalG": 45.2,
  "grade": "official",
  "sourceUrl": "https://www.mega-mgccoffee.com/menu/menu.php?category=1&menu_category1=1&menu_category2=1&page=1"
 },
 {
  "brand": "mega",
  "name": "라이트 바닐라 아몬드라떼",
  "spec": "ICE, 컵 591ml",
  "totalG": 3.1,
  "grade": "official",
  "sourceUrl": "https://www.mega-mgccoffee.com/menu/menu.php?category=1&menu_category1=1&menu_category2=1&page=1"
 },
 {
  "brand": "mega",
  "name": "흑당버블라떼",
  "spec": "ICE, 컵 591ml",
  "totalG": 27.2,
  "grade": "official",
  "sourceUrl": "https://www.mega-mgccoffee.com/menu/menu.php?category=6&menu_category1=1&menu_category2=1&page=2"
 },
 {
  "brand": "mega",
  "name": "무카페인 오르조라떼",
  "spec": "ICE, 컵 591ml",
  "totalG": 21.7,
  "grade": "official",
  "sourceUrl": "https://www.mega-mgccoffee.com/menu/"
 },
 {
  "brand": "compose",
  "name": "바닐라라떼",
  "spec": "HOT, 591ml",
  "totalG": 29.6,
  "grade": "publicdb",
  "sourceUrl": "https://gapjigi.com/scan/eatout/m/D220-723050000-0002/",
  "note": "식약처 데이터 전재, DB 기준일 2025-05-08"
 },
 {
  "brand": "compose",
  "name": "카페라떼",
  "spec": "ICED, 591ml",
  "totalG": 10,
  "grade": "publicdb",
  "sourceUrl": "https://gapjigi.com/scan/eatout/b/b0u21z3r0yly5ir/",
  "note": "식약처 데이터 전재, undefined"
 },
 {
  "brand": "compose",
  "name": "카라멜마끼아또",
  "spec": "ICED, 591ml",
  "totalG": 30.7,
  "grade": "publicdb",
  "sourceUrl": "https://gapjigi.com/scan/eatout/b/b0u21z3r0yly5ir/",
  "note": "식약처 데이터 전재, undefined"
 },
 {
  "brand": "compose",
  "name": "흑당 카페라떼",
  "spec": "ICED, 591ml",
  "totalG": 42.6,
  "grade": "publicdb",
  "sourceUrl": "https://gapjigi.com/scan/eatout/b/b0u21z3r0yly5ir/",
  "note": "식약처 데이터 전재, undefined"
 },
 {
  "brand": "starbucks",
  "name": "카라멜 마키아또",
  "spec": "HOT, Tall 355ml",
  "totalG": 22,
  "grade": "official",
  "sourceUrl": "https://www.starbucks.co.kr/menu/drink_view.do?product_cd=126197"
 },
 {
  "brand": "starbucks",
  "name": "디카페인 카라멜 마키아또",
  "spec": "HOT, Tall 355ml",
  "totalG": 22,
  "grade": "official",
  "sourceUrl": "https://www.starbucks.co.kr/menu/drink_view.do?product_cd=9200000000648"
 },
 {
  "brand": "hollys",
  "name": "흑임자 버터크림 라떼",
  "spec": "HOT, Regular 354ml",
  "totalG": 32,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/espresso.do"
 },
 {
  "brand": "hollys",
  "name": "흑임자 버터크림 라떼",
  "spec": "ICED, Regular 354ml",
  "totalG": 28,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/espresso.do"
 },
 {
  "brand": "hollys",
  "name": "블랙샷 라떼",
  "spec": "HOT, Regular 354ml",
  "totalG": 33,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/espresso.do"
 },
 {
  "brand": "hollys",
  "name": "블랙샷 라떼",
  "spec": "ICED, Regular 354ml",
  "totalG": 17,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/espresso.do"
 },
 {
  "brand": "hollys",
  "name": "바닐라 딜라이트",
  "spec": "HOT, Regular 354ml",
  "totalG": 31,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/espresso.do"
 },
 {
  "brand": "hollys",
  "name": "바닐라 딜라이트",
  "spec": "ICED, Regular 354ml",
  "totalG": 25,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/espresso.do"
 },
 {
  "brand": "hollys",
  "name": "콜드브루",
  "spec": "ICED, Regular 354ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/espresso.do"
 },
 {
  "brand": "mammoth",
  "name": "초코라떼",
  "spec": "HOT, 16oz",
  "totalG": 41.9,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=BAhKKoYevCLn",
  "note": "매장 후기의 영양정보"
 },
 {
  "brand": "mammoth",
  "name": "초코라떼",
  "spec": "ICE, 20oz",
  "totalG": 38.3,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=BAhKKoYevCLn",
  "note": "매장 후기의 영양정보"
 },
 {
  "brand": "paiks",
  "name": "원조커피",
  "spec": "ICED, 컵 660ml",
  "totalG": 68.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "name": "아이스티샷추가",
  "spec": "ICE, 컵 660ml",
  "totalG": 63,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "name": "블루베리요거트스무디",
  "spec": "ICED, 컵 660ml",
  "totalG": 93.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "name": "블랙 벨벳 말차라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 51.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "name": "쿨라임에이드",
  "spec": "ICE, 컵 660ml",
  "totalG": 47,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "name": "우리쌀라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 45.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "twosome",
  "name": "카페 라떼",
  "spec": "ICE, 414ml",
  "totalG": 7,
  "grade": "secondary",
  "sourceUrl": "https://xn--ok1b339atva46w.com/?cat=yogurt",
  "note": "저당위키, 공식 원문 미대조"
 },
 {
  "brand": "twosome",
  "name": "바닐라 라떼",
  "spec": "HOT, 355ml",
  "totalG": 31,
  "grade": "secondary",
  "sourceUrl": "https://xn--ok1b339atva46w.com/?cat=yogurt",
  "note": "저당위키, 공식 원문 미대조"
 },
 {
  "brand": "twosome",
  "name": "카페 모카",
  "spec": "ICE, 414ml",
  "totalG": 31,
  "grade": "secondary",
  "sourceUrl": "https://xn--ok1b339atva46w.com/?cat=yogurt",
  "note": "저당위키, 공식 원문 미대조"
 },
 {
  "brand": "ediya",
  "name": "너티초콜릿",
  "spec": "ICE, L 컵 532ml",
  "totalG": 62,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=7L29b5xRHIx2",
  "note": "매장 후기의 영양정보"
 },
 {
  "brand": "hio",
  "name": "딥카페라떼",
  "spec": "ICE, 500ml",
  "totalG": 11.6,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=9OXJjyaAPoiM",
  "note": "매장 후기, 공식 자료 인용"
 },
 {
  "brand": "hio",
  "name": "딥카페라떼",
  "spec": "HOT, 크기 미확인",
  "totalG": 17.4,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=9OXJjyaAPoiM",
  "note": "매장 후기, HOT 크기 명시 불충분"
 },
 {
  "brand": "tenpercent",
  "name": "디카페인 텐라떼",
  "spec": "온도 미확인, 295ml",
  "totalG": 25.25,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=1jp0rsmY0lCl",
  "note": "매장 후기"
 },
 {
  "brand": "tenpercent",
  "name": "텐라떼",
  "spec": "ICE, 10oz",
  "totalG": 22.58,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=WPiNoqZZ2BIh",
  "note": "매장 후기; 위 디카페인 제품과 레시피·게시 시점이 다를 수 있음"
 },
 {
  "brand": "mega",
  "name": "아메리카노",
  "spec": "HOT · 크기 미기재",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "꿀아메리카노",
  "spec": "HOT · 크기 미기재",
  "totalG": 36.9,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "헤이즐넛아메리카노",
  "spec": "HOT · 크기 미기재",
  "totalG": 9.2,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "바닐라아메리카노",
  "spec": "HOT · 크기 미기재",
  "totalG": 17.7,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "헛개리카노",
  "spec": "HOT · 크기 미기재",
  "totalG": 2.4,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "카페라떼",
  "spec": "HOT · 크기 미기재",
  "totalG": 11.7,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "카푸치노",
  "spec": "HOT · 크기 미기재",
  "totalG": 11.6,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "바닐라라떼",
  "spec": "HOT · 크기 미기재",
  "totalG": 30.2,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "헤이즐넛라떼",
  "spec": "HOT · 크기 미기재",
  "totalG": 21.7,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "카라멜마끼아또",
  "spec": "HOT · 크기 미기재",
  "totalG": 30.9,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "연유라떼",
  "spec": "HOT · 크기 미기재",
  "totalG": 44.1,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "카페모카",
  "spec": "HOT · 크기 미기재",
  "totalG": 41.6,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "에스프레소",
  "spec": "HOT · 크기 미기재",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "mega",
  "name": "에스프레소 도피오",
  "spec": "HOT · 크기 미기재",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 영양성분표(2026-10-29 버전) 이미지에서 직접 확인"
 },
 {
  "brand": "banapresso",
  "name": "화이트 아메리카노",
  "spec": "미확인",
  "totalG": 4.5,
  "kcal": 62,
  "grade": "official",
  "sourceUrl": "https://www.banapresso.com/info/tasty/31",
  "note": "당시 공식 게시물(2025-06) 기준, 현재 레시피와 다를 수 있음"
 },
 {
  "brand": "banapresso",
  "name": "제로슈가 스위트 아메리카노",
  "spec": "미확인",
  "totalG": 0,
  "kcal": 2,
  "grade": "official",
  "sourceUrl": "https://www.banapresso.com/info/tasty/31",
  "note": "당시 공식 게시물(2025-06) 기준, 현재 레시피와 다를 수 있음"
 },
 {
  "brand": "banapresso",
  "name": "카페라떼",
  "spec": "미확인",
  "totalG": 12.15,
  "kcal": 164,
  "grade": "official",
  "sourceUrl": "https://www.banapresso.com/info/tasty/31",
  "note": "당시 공식 게시물(2025-06) 기준, 현재 레시피와 다를 수 있음"
 },
 {
  "brand": "banapresso",
  "name": "제로슈가 레몬아이스티",
  "spec": "ICE, 크기 미확인",
  "totalG": 0,
  "kcal": 18,
  "grade": "official",
  "sourceUrl": "https://www.banapresso.com/info/tasty/32",
  "note": "당시 공식 게시물(2025-06) 기준, 현재 레시피와 다를 수 있음"
 },
 {
  "brand": "banapresso",
  "name": "제로슈가 복숭아아이스티",
  "spec": "ICE, 크기 미확인",
  "totalG": 0,
  "kcal": 7,
  "grade": "official",
  "sourceUrl": "https://www.banapresso.com/info/tasty/32",
  "note": "당시 공식 게시물(2025-06) 기준, 현재 레시피와 다를 수 있음"
 },
 {
  "brand": "banapresso",
  "name": "NEW 복숭아아이스티 (리얼 과육)",
  "spec": "ICE, 크기 미확인",
  "totalG": 13.3,
  "kcal": 60,
  "grade": "official",
  "sourceUrl": "https://www.banapresso.com/info/tasty/32",
  "note": "당시 공식 게시물(2025-06) 기준, 현재 레시피와 다를 수 있음"
 },
 {
  "brand": "banapresso",
  "name": "히비스커스티",
  "spec": "온도·크기 미확인",
  "totalG": 0,
  "kcal": 2,
  "grade": "official",
  "sourceUrl": "https://www.banapresso.com/info/tasty/32",
  "note": "당시 공식 게시물(2025-06) 기준, 현재 레시피와 다를 수 있음"
 },
 {
  "brand": "banapresso",
  "name": "미숫가루라떼",
  "spec": "온도·크기 미확인",
  "totalG": 14,
  "kcal": 286,
  "grade": "official",
  "sourceUrl": "https://www.banapresso.com/info/tasty/32",
  "note": "당시 공식 게시물(2025-06) 기준, 현재 레시피와 다를 수 있음"
 },
 {
  "brand": "ediya",
  "name": "아이스 바닐라라떼",
  "spec": "L, 532ml",
  "totalG": 25,
  "grade": "thirdparty",
  "sourceUrl": "https://cafe-menu-beta-three.vercel.app/menu/671925e5981d53715b66e77d",
  "note": "제3자 사이트 전재, 기준일 미확인"
 },
 {
  "brand": "twosome",
  "name": "아이스 바닐라라떼",
  "spec": "Regular, 414ml",
  "totalG": 23,
  "grade": "thirdparty",
  "sourceUrl": "https://cafe-menu-beta-three.vercel.app/menu/6701163748f2f5701ae8bb4e",
  "note": "제3자 사이트 전재, 기준일 미확인"
 },
 {
  "brand": "starbucks",
  "name": "나이트로 콜드 브루",
  "spec": "크기 미확인",
  "totalG": 0,
  "grade": "secondary",
  "note": "2차 PDF 1쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "콜드 브루",
  "spec": "크기 미확인",
  "totalG": 0,
  "grade": "secondary",
  "note": "2차 PDF 1쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "콜드 브루",
  "spec": "Trenta",
  "totalG": 0,
  "grade": "secondary",
  "note": "2차 PDF 1쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "나이트로 바닐라 크림",
  "spec": "크기 미확인",
  "totalG": 10,
  "grade": "secondary",
  "note": "2차 PDF 1쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "바닐라 크림 콜드 브루",
  "spec": "크기 미확인",
  "totalG": 11,
  "grade": "secondary",
  "note": "2차 PDF 1쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "오트 콜드 브루",
  "spec": "크기 미확인",
  "totalG": 14,
  "grade": "secondary",
  "note": "2차 PDF 1쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "돌체 콜드 브루",
  "spec": "크기 미확인",
  "totalG": 29,
  "grade": "secondary",
  "note": "2차 PDF 1쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "제주 비자림 콜드 브루",
  "spec": "크기 미확인",
  "totalG": 39,
  "grade": "secondary",
  "note": "2차 PDF 1쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "오늘의 커피",
  "spec": "크기 미확인",
  "totalG": 0,
  "grade": "secondary",
  "note": "2차 PDF 2쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 카페 아메리카노",
  "spec": "크기 미확인",
  "totalG": 0,
  "grade": "secondary",
  "note": "2차 PDF 2쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "카페 아메리카노",
  "spec": "크기 미확인",
  "totalG": 0,
  "grade": "secondary",
  "note": "2차 PDF 2쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "카푸치노",
  "spec": "크기 미확인",
  "totalG": 8,
  "grade": "secondary",
  "note": "2차 PDF 2쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 카페 라떼",
  "spec": "크기 미확인",
  "totalG": 8,
  "grade": "secondary",
  "note": "2차 PDF 2쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "카페 라떼",
  "spec": "크기 미확인",
  "totalG": 13,
  "grade": "secondary",
  "note": "2차 PDF 2쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 바닐라 빈 라떼",
  "spec": "크기 미확인",
  "totalG": 20,
  "grade": "secondary",
  "note": "2차 PDF 3쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 카페 모카",
  "spec": "크기 미확인",
  "totalG": 21,
  "grade": "secondary",
  "note": "2차 PDF 3쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 카라멜 마키아또",
  "spec": "크기 미확인",
  "totalG": 22,
  "grade": "secondary",
  "note": "2차 PDF 3쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "카라멜 마키아또",
  "spec": "크기 미확인",
  "totalG": 22,
  "grade": "secondary",
  "note": "2차 PDF 3쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "카페 모카",
  "spec": "크기 미확인",
  "totalG": 25,
  "grade": "secondary",
  "note": "2차 PDF 3쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "바닐라 빈 라떼",
  "spec": "크기 미확인",
  "totalG": 27,
  "grade": "secondary",
  "note": "2차 PDF 3쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 스타벅스 돌체 라떼",
  "spec": "크기 미확인",
  "totalG": 35,
  "grade": "secondary",
  "note": "2차 PDF 3쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "스타벅스 돌체 라떼",
  "spec": "크기 미확인",
  "totalG": 39,
  "grade": "secondary",
  "note": "2차 PDF 3쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "제주 말차 크림 프라푸치노",
  "spec": "크기 미확인",
  "totalG": 28,
  "grade": "secondary",
  "note": "2차 PDF 4쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "에스프레소 프라푸치노",
  "spec": "크기 미확인",
  "totalG": 29,
  "grade": "secondary",
  "note": "2차 PDF 4쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "카라멜 프라푸치노",
  "spec": "크기 미확인",
  "totalG": 39,
  "grade": "secondary",
  "note": "2차 PDF 4쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "자바 칩 프라푸치노",
  "spec": "크기 미확인",
  "totalG": 42,
  "grade": "secondary",
  "note": "2차 PDF 4쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "제주 까망 크림 프라푸치노",
  "spec": "크기 미확인",
  "totalG": 79,
  "grade": "secondary",
  "note": "2차 PDF 4쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "망고 바나나 블렌디드",
  "spec": "크기 미확인",
  "totalG": 45,
  "grade": "secondary",
  "note": "2차 PDF 5쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "딸기 아사이 레모네이드 스타벅스 리프레셔",
  "spec": "Trenta",
  "totalG": 62,
  "grade": "secondary",
  "note": "2차 PDF 5쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 얼 그레이 티",
  "spec": "크기 미확인",
  "totalG": 0,
  "grade": "secondary",
  "note": "2차 PDF 6쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 제주 말차 라떼",
  "spec": "크기 미확인",
  "totalG": 16,
  "grade": "secondary",
  "note": "2차 PDF 7쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "제주 말차 라떼",
  "spec": "크기 미확인",
  "totalG": 20,
  "grade": "secondary",
  "note": "2차 PDF 7쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "자몽 허니 블랙 티",
  "spec": "크기 미확인",
  "totalG": 30,
  "grade": "secondary",
  "note": "2차 PDF 7쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 자몽 허니 블랙 티",
  "spec": "Trenta",
  "totalG": 79,
  "grade": "secondary",
  "note": "2차 PDF 8쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "아이스 시그니처 초콜릿",
  "spec": "크기 미확인",
  "totalG": 22,
  "grade": "secondary",
  "note": "2차 PDF 8쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "starbucks",
  "name": "시그니처 핫 초콜릿",
  "spec": "크기 미확인",
  "totalG": 39,
  "grade": "secondary",
  "note": "2차 PDF 8쪽, 현재 판매·레시피 미확인"
 },
 {
  "brand": "oozy",
  "name": "아메리터",
  "spec": "ICE · 32oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "아메리카노",
  "spec": "HOT · 20oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "아메리카노",
  "spec": "ICE · 24oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "꿀 아메리카노",
  "spec": "HOT · 20oz",
  "totalG": 44,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "꿀 아메리카노",
  "spec": "ICE · 24oz",
  "totalG": 44,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "헤이즐넛 아메리카노",
  "spec": "HOT · 20oz",
  "totalG": 20.7,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "헤이즐넛 아메리카노",
  "spec": "ICE · 24oz",
  "totalG": 20.7,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "제로 헤이즐넛 아메리카노",
  "spec": "HOT · 20oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "제로 헤이즐넛 아메리카노",
  "spec": "ICE · 24oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "레모니카노",
  "spec": "ICE · 24oz",
  "totalG": 15.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "우지믹스커피",
  "spec": "ICE · 24oz",
  "totalG": 46.2,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "우지믹스커피",
  "spec": "ICE · 32oz",
  "totalG": 77.1,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카페라떼",
  "spec": "HOT · 20oz",
  "totalG": 11.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카페라떼",
  "spec": "ICE · 20oz",
  "totalG": 10,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카페라떼",
  "spec": "ICE · 32oz",
  "totalG": 17,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "딥 카페라떼",
  "spec": "HOT · 20oz",
  "totalG": 15,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "딥 카페라떼",
  "spec": "ICE · 20oz",
  "totalG": 12,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "딥 카페라떼",
  "spec": "ICE · 32oz",
  "totalG": 22.5,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카푸치노",
  "spec": "HOT · 20oz",
  "totalG": 11.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카푸치노",
  "spec": "ICE · 20oz",
  "totalG": 8.8,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "꿀카페라떼",
  "spec": "HOT · 20oz",
  "totalG": 55.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "꿀카페라떼",
  "spec": "ICE · 20oz",
  "totalG": 54,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "바닐라라떼",
  "spec": "HOT · 20oz",
  "totalG": 33.2,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "바닐라라떼",
  "spec": "ICE · 20oz",
  "totalG": 31.9,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "바닐라라떼",
  "spec": "ICE · 32oz",
  "totalG": 54.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "라이트 바닐라라떼",
  "spec": "HOT · 20oz",
  "totalG": 10.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "라이트 바닐라라떼",
  "spec": "ICE · 20oz",
  "totalG": 10,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카라멜마끼아또",
  "spec": "HOT · 20oz",
  "totalG": 41.9,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카라멜마끼아또",
  "spec": "ICE · 20oz",
  "totalG": 40.6,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카페모카",
  "spec": "HOT · 20oz",
  "totalG": 38.7,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "카페모카",
  "spec": "ICE · 20oz",
  "totalG": 34.7,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "연유라떼",
  "spec": "HOT · 20oz",
  "totalG": 44.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "연유라떼",
  "spec": "ICE · 20oz",
  "totalG": 43.1,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 2쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "흑임자 모닝커피",
  "spec": "ICE · 20oz",
  "totalG": 27,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "솔티드 브라운버터 라떼",
  "spec": "ICE · 20oz",
  "totalG": 33.7,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "콜드브루커피",
  "spec": "HOT · 20oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "콜드브루커피",
  "spec": "ICE · 20oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "콜드브루라떼",
  "spec": "HOT · 20oz",
  "totalG": 11.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "콜드브루라떼",
  "spec": "ICE · 20oz",
  "totalG": 10,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "레몬에이드",
  "spec": "ICE · 24oz",
  "totalG": 62.8,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "자몽에이드",
  "spec": "ICE · 24oz",
  "totalG": 51.9,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "청포도에이드",
  "spec": "ICE · 24oz",
  "totalG": 80.6,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "쿨라임에이드",
  "spec": "ICE · 24oz",
  "totalG": 82.5,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "초코라떼",
  "spec": "HOT · 20oz",
  "totalG": 57.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "초코라떼",
  "spec": "ICE · 20oz",
  "totalG": 49.1,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "초코라떼",
  "spec": "ICE · 32oz",
  "totalG": 77.7,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "녹차라떼",
  "spec": "HOT · 20oz",
  "totalG": 52.4,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "녹차라떼",
  "spec": "ICE · 20oz",
  "totalG": 48.1,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "플레인 요거트 스무디",
  "spec": "ICE · 20oz",
  "totalG": 82.5,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "딸기 요거트 스무디",
  "spec": "ICE · 20oz",
  "totalG": 96.6,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 3쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "더블커피 프라페",
  "spec": "ICE · 20oz",
  "totalG": 57.2,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "오레오 프라페",
  "spec": "ICE · 20oz",
  "totalG": 79.3,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "얼그레이 티",
  "spec": "HOT · 20oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "얼그레이 티",
  "spec": "ICE · 24oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "제로 복숭아아이스티",
  "spec": "ICE · 24oz",
  "totalG": 0,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "복숭아아이스티",
  "spec": "ICE · 24oz",
  "totalG": 48,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "복숭아아이스티",
  "spec": "ICE · 32oz",
  "totalG": 80,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "석류아이스티",
  "spec": "ICE · 24oz",
  "totalG": 66.6,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "석류아이스티",
  "spec": "ICE · 32oz",
  "totalG": 111.1,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "유자차",
  "spec": "HOT · 20oz",
  "totalG": 59,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 },
 {
  "brand": "oozy",
  "name": "유자차",
  "spec": "ICE · 24oz",
  "totalG": 73.8,
  "grade": "official",
  "note": "본사 공지 PDF(2026년 9월 기준) 4쪽, 표준 레시피 기준"
 }
];
