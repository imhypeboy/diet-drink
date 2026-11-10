// 자동 생성: docs/research/cafe-sugar-report-v2.md(메가 제외, 이후 v3·빽다방 보고서로 일부 갱신)와 docs/research/mega-nutrition-transcription.md(메가) 표를 그대로 옮긴 값. 조사일 2026-11-09, 일부 브랜드는 v3(docs/research/cafe-sugar-report-v3.md, 2026-11-10), 빽다방 보고서, other coffee V5(docs/research/other-coffee-v5.md)로 갱신.
// 수치는 모두 '총당류'입니다. 첨가당은 어느 출처에서도 분리 표시되지 않아 값이 없습니다.
export type SourceGrade = "official" | "publicdb" | "thirdparty" | "secondary";
export interface ReportRow { brand: string; category?: string; name: string; spec: string; totalG: number; kcal?: number; grade: SourceGrade; sourceUrl?: string; note?: string }
export const REPORT_BRANDS = [{"id":"mega","name":"메가MGC커피"},{"id":"compose","name":"컴포즈커피"},{"id":"starbucks","name":"스타벅스"},{"id":"hollys","name":"할리스"},{"id":"mammoth","name":"매머드커피"},{"id":"paiks","name":"빽다방"},{"id":"twosome","name":"투썸플레이스"},{"id":"ediya","name":"이디야커피"},{"id":"oozy","name":"우지커피"},{"id":"hio","name":"하이오커피"},{"id":"tenpercent","name":"텐퍼센트커피"},{"id":"banapresso","name":"바나프레소"},{"id":"tenbillion","name":"백억커피"}] as const;
const ROWS_0: ReportRow[] = [
 {
  "brand": "mega",
  "category": "커피",
  "name": "아메리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 16,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "꿀아메리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 36.9,
  "kcal": 202,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "헤이즐넛아메리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 9.2,
  "kcal": 71,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "바닐라아메리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 17.7,
  "kcal": 88,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "헛개리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 2.4,
  "kcal": 41,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "카페라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 11.7,
  "kcal": 187,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "카푸치노",
  "spec": "HOT, 크기 미기재",
  "totalG": 11.6,
  "kcal": 162,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "바닐라라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 30.2,
  "kcal": 250,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "헤이즐넛라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 21.7,
  "kcal": 233,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "카라멜마끼아또",
  "spec": "HOT, 크기 미기재",
  "totalG": 30.9,
  "kcal": 254,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "연유라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 44.1,
  "kcal": 378,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "카페모카",
  "spec": "HOT, 크기 미기재",
  "totalG": 41.6,
  "kcal": 397,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "에스프레소",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 8,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "에스프레소 도피오",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 16,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "핫초코",
  "spec": "HOT, 크기 미기재",
  "totalG": 59.4,
  "kcal": 428,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "녹차라떼(기존)",
  "spec": "HOT, 크기 미기재",
  "totalG": 36.6,
  "kcal": 264,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "녹차라떼(변경)",
  "spec": "HOT, 크기 미기재",
  "totalG": 42.1,
  "kcal": 288,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "곡물라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 45.2,
  "kcal": 435,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "로얄밀크티라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 41.8,
  "kcal": 320,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "고구마라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 42.4,
  "kcal": 339,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "토피넛라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 39.1,
  "kcal": 400,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "캐모마일",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 8,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "페퍼민트",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 8,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "녹차",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 13,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "얼그레이",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 5,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "자몽차",
  "spec": "HOT, 크기 미기재",
  "totalG": 57,
  "kcal": 245,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "레몬차",
  "spec": "HOT, 크기 미기재",
  "totalG": 59.3,
  "kcal": 261,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "유자차",
  "spec": "HOT, 크기 미기재",
  "totalG": 58.3,
  "kcal": 253,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "허니자몽블랙티",
  "spec": "HOT, 크기 미기재",
  "totalG": 50.2,
  "kcal": 249,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "사과유자차",
  "spec": "HOT, 크기 미기재",
  "totalG": 47,
  "kcal": 227,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "상큼 리치티",
  "spec": "HOT, 크기 미기재",
  "totalG": 59.4,
  "kcal": 266,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "유자생강차",
  "spec": "HOT, 크기 미기재",
  "totalG": 88.7,
  "kcal": 389,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "아메리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 16,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "메가리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 24,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "꿀아메리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 36.9,
  "kcal": 202,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "헤이즐넛아메리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 12.3,
  "kcal": 89,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "바닐라아메리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 23.5,
  "kcal": 111,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "헛개리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 2.4,
  "kcal": 41,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "왕메가 헛개리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 4,
  "kcal": 66,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "카페라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 11.5,
  "kcal": 166,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "왕메가카페라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 20,
  "kcal": 284,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "카푸치노",
  "spec": "ICE, 크기 미기재",
  "totalG": 10.3,
  "kcal": 146,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "바닐라라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 33.5,
  "kcal": 241,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "헤이즐넛라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 22.3,
  "kcal": 219,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "카라멜마끼아또",
  "spec": "ICE, 크기 미기재",
  "totalG": 34.3,
  "kcal": 246,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "카페모카",
  "spec": "ICE, 크기 미기재",
  "totalG": 31.7,
  "kcal": 310,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "연유라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 35.5,
  "kcal": 319,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "큐브라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 35.5,
  "kcal": 330,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "할메가커피",
  "spec": "ICE, 크기 미기재",
  "totalG": 28.7,
  "kcal": 259,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "왕할메가커피",
  "spec": "ICE, 크기 미기재",
  "totalG": 45.4,
  "kcal": 410,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "라이트 바닐라 아몬드라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 5.4,
  "kcal": 83,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "커피",
  "name": "할메가미숫커피",
  "spec": "ICE, 크기 미기재",
  "totalG": 47.4,
  "kcal": 419,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "콜드브루",
  "name": "콜드브루 오리지널",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 12,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "콜드브루",
  "name": "콜드브루라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 12.5,
  "kcal": 175,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "콜드브루",
  "name": "콜드브루 오리지널",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 9,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "콜드브루",
  "name": "콜드브루라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 11,
  "kcal": 152,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "콜드브루",
  "name": "콜드브루 디카페인",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 13,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "콜드브루",
  "name": "콜드브루 디카페인라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 12.5,
  "kcal": 176,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "콜드브루",
  "name": "콜드브루 디카페인",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 10,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "콜드브루",
  "name": "콜드브루 디카페인라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 11,
  "kcal": 153,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "아이스초코",
  "spec": "ICE, 크기 미기재",
  "totalG": 46.9,
  "kcal": 323,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "왕메가초코",
  "spec": "ICE, 크기 미기재",
  "totalG": 73.6,
  "kcal": 515,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "곡물라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 43.9,
  "kcal": 418,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "로얄밀크티라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 38,
  "kcal": 271,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "녹차라떼(기존)",
  "spec": "ICE, 크기 미기재",
  "totalG": 40.7,
  "kcal": 272,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "녹차라떼(변경)",
  "spec": "ICE, 크기 미기재",
  "totalG": 45.1,
  "kcal": 292,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "고구마라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 38.6,
  "kcal": 285,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "토피넛라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 37.1,
  "kcal": 379,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "오레오초코라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 46.8,
  "kcal": 493,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "딸기라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 58,
  "kcal": 315,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "초코젤라또 말차라떼(기존)",
  "spec": "ICE, 크기 미기재",
  "totalG": 46.8,
  "kcal": 327,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "라떼",
  "name": "초코젤라또 말차라떼(변경)",
  "spec": "ICE, 크기 미기재",
  "totalG": 52.3,
  "kcal": 332,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "캐모마일",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 7,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "페퍼민트",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 7,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "녹차",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 6,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "얼그레이",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 6,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "복숭아아이스티",
  "spec": "ICE, 크기 미기재",
  "totalG": 55,
  "kcal": 240,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "왕메가아이스티",
  "spec": "ICE, 크기 미기재",
  "totalG": 88,
  "kcal": 384,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "제로 복숭아 아이스티",
  "spec": "ICE, 크기 미기재",
  "totalG": 0.2,
  "kcal": 7,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "자몽차",
  "spec": "ICE, 크기 미기재",
  "totalG": 52.8,
  "kcal": 227,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "레몬차",
  "spec": "ICE, 크기 미기재",
  "totalG": 71.1,
  "kcal": 312,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "유자차",
  "spec": "ICE, 크기 미기재",
  "totalG": 70,
  "kcal": 304,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "허니자몽블랙티",
  "spec": "ICE, 크기 미기재",
  "totalG": 47.6,
  "kcal": 253,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "사과유자차",
  "spec": "ICE, 크기 미기재",
  "totalG": 37.5,
  "kcal": 242,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "왕메가사과유자차",
  "spec": "ICE, 크기 미기재",
  "totalG": 76.7,
  "kcal": 313,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "티",
  "name": "상큼 리치티",
  "spec": "ICE, 크기 미기재",
  "totalG": 59.4,
  "kcal": 266,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "딸기주스",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 47.3,
  "kcal": 242,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "딸기바나나주스",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 46.9,
  "kcal": 297,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "골드키위주스",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 38.7,
  "kcal": 203,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "체리콕",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 77,
  "kcal": 314,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "레몬에이드",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 53.6,
  "kcal": 224,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "블루레몬에이드",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 65.1,
  "kcal": 270,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "자몽에이드",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 49.6,
  "kcal": 208,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "청포도에이드",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 81,
  "kcal": 341,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "메가에이드",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 50,
  "kcal": 260,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "라임모히또",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 59.4,
  "kcal": 257,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "에이드·주스",
  "name": "제로 부스트 에이드",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 0.7,
  "kcal": 11,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "플레인요거트스무디",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 105,
  "kcal": 544,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "망고요거트스무디",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 73.3,
  "kcal": 389,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "딸기요거트스무디",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 85.9,
  "kcal": 444,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "블루베리요거트스무디",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 111.6,
  "kcal": 542,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "귤톡톡젤리스무디",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 78.7,
  "kcal": 369,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "코코넛커피스무디",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 75,
  "kcal": 700,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "골드망고스무디",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 49.5,
  "kcal": 218,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "밀크쉐이크",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 62.4,
  "kcal": 401,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "쿠키프라페",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 73,
  "kcal": 760,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "민트프라페",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 82.6,
  "kcal": 666,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "리얼초코프라페",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 78.7,
  "kcal": 599,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "녹차프라페(기존)",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 76.7,
  "kcal": 522,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "녹차프라페(변경)",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 86.6,
  "kcal": 547,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "커피프라페",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 46,
  "kcal": 462,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "딸기쿠키프라페",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 74.1,
  "kcal": 590,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "플레인퐁크러쉬",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 56.2,
  "kcal": 547,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "딸기퐁크러쉬",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 67.3,
  "kcal": 608,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "바나나퐁크러쉬",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 74.8,
  "kcal": 673,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "초코허니퐁크러쉬",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 79.5,
  "kcal": 663,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "흑당버블라떼",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 27.2,
  "kcal": 320,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "흑당버블밀크티라떼",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 24.4,
  "kcal": 330,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "흑당라떼",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 52.3,
  "kcal": 319,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "스무디·프라페",
  "name": "흑당밀크티라떼",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 49.3,
  "kcal": 310,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 에스프레소",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 0,
  "kcal": 7,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 아메리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 0,
  "kcal": 15,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 꿀아메리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 36.9,
  "kcal": 200,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 헤이즐넛아메리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 9.2,
  "kcal": 69,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 바닐라아메리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 17.7,
  "kcal": 86,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 헛개리카노",
  "spec": "HOT, 크기 미기재",
  "totalG": 2.4,
  "kcal": 40,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 카페라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 13.8,
  "kcal": 193,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 카푸치노",
  "spec": "HOT, 크기 미기재",
  "totalG": 11.6,
  "kcal": 161,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 바닐라라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 33.5,
  "kcal": 240,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 헤이즐넛라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 21.7,
  "kcal": 232,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 카라멜마끼아또",
  "spec": "HOT, 크기 미기재",
  "totalG": 30.9,
  "kcal": 253,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 카페모카",
  "spec": "HOT, 크기 미기재",
  "totalG": 41.6,
  "kcal": 396,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 연유라떼",
  "spec": "HOT, 크기 미기재",
  "totalG": 42.3,
  "kcal": 368,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 아메리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 15,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 메가리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 0,
  "kcal": 22,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 꿀아메리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 36.9,
  "kcal": 200,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 헤이즐넛아메리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 12.3,
  "kcal": 87,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 바닐라아메리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 23.5,
  "kcal": 110,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 헛개리카노",
  "spec": "ICE, 크기 미기재",
  "totalG": 2.4,
  "kcal": 40,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 왕메가헛개리카노",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 4,
  "kcal": 64,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 카페라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 11.5,
  "kcal": 164,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 왕메가카페라떼",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 20,
  "kcal": 282,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 카푸치노",
  "spec": "ICE, 크기 미기재",
  "totalG": 10.3,
  "kcal": 145,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 바닐라라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 30.2,
  "kcal": 249,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 헤이즐넛라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 22.3,
  "kcal": 217,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 카라멜마끼아또",
  "spec": "ICE, 크기 미기재",
  "totalG": 33.8,
  "kcal": 238,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 카페모카",
  "spec": "ICE, 크기 미기재",
  "totalG": 41.6,
  "kcal": 396,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 연유라떼",
  "spec": "ICE, 크기 미기재",
  "totalG": 35.5,
  "kcal": 318,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
 },
 {
  "brand": "mega",
  "category": "디카페인",
  "name": "디카페인 라이트 바닐라아몬드라떼",
  "spec": "온도 미기재, 크기 미기재",
  "totalG": 5.4,
  "kcal": 82,
  "grade": "official",
  "sourceUrl": "https://mega-mgccoffee.com/bbs/detail/?bbs_idx=198&bbs_category=1&bbs_detail_category=&bbs_page=1",
  "note": "공식 성분표 이미지 전사, 버전·제공량 미표기"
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
  "category": "시그니처",
  "name": "딥카페라떼",
  "spec": "ICE, 500ml",
  "totalG": 12,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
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
 },
 {
  "brand": "hollys",
  "name": "누룽지팝 초코크림라떼",
  "spec": "HOT, Regular 354ml",
  "totalG": 39,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/signature.do"
 },
 {
  "brand": "hollys",
  "name": "누룽지팝 초코크림라떼",
  "spec": "ICE, Regular 354ml",
  "totalG": 30,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/signature.do"
 },
 {
  "brand": "hollys",
  "name": "모과배차",
  "spec": "HOT, Regular 354ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/signature.do"
 },
 {
  "brand": "hollys",
  "name": "모과배차",
  "spec": "ICE, Regular 354ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/signature.do"
 },
 {
  "brand": "hollys",
  "name": "딸기 라떼",
  "spec": "ICE, Grande 472ml",
  "totalG": 60,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/signature.do"
 },
 {
  "brand": "hollys",
  "name": "흑당 버블티",
  "spec": "ICE, Regular 354ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/signature.do"
 },
 {
  "brand": "hollys",
  "name": "민트초코",
  "spec": "HOT, Regular 354ml",
  "totalG": 55,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/signature.do"
 },
 {
  "brand": "hollys",
  "name": "민트초코",
  "spec": "ICE, Regular 354ml",
  "totalG": 48,
  "grade": "official",
  "sourceUrl": "https://www.hollys.co.kr/menu/signature.do"
 },
 {
  "brand": "twosome",
  "name": "구운 밤 라떼",
  "spec": "온도 미확인, 355ml",
  "totalG": 39,
  "grade": "official",
  "sourceUrl": "https://mo.twosome.co.kr/mn/menuInfoDetail.do?menuCd=10302717",
  "note": "공식 검색 결과에 HOT/ICE 탭이 함께 표시되어 수치가 어느 온도의 값인지 확인하지 못함"
 },
 {
  "brand": "ediya",
  "name": "토피넛 라떼",
  "spec": "ICED, L 컵 520ml",
  "totalG": 24,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=&skeyword=%ED%86%A0%ED%94%BC%EB%84%9B"
 },
 {
  "brand": "ediya",
  "name": "토피넛 라떼",
  "spec": "HOT, L 컵 520ml",
  "totalG": 30,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=&skeyword=%ED%86%A0%ED%94%BC%EB%84%9B"
 },
 {
  "brand": "ediya",
  "name": "토피넛 라떼",
  "spec": "ICED, EX 컵 670ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=&skeyword=%ED%86%A0%ED%94%BC%EB%84%9B"
 },
 {
  "brand": "ediya",
  "name": "토피넛 플랫치노",
  "spec": "ICE, EX 컵 670ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=&skeyword=%ED%86%A0%ED%94%BC%EB%84%9B"
 },
 {
  "brand": "ediya",
  "name": "흑임자 크림 라떼",
  "spec": "HOT, L 컵 520ml",
  "totalG": 55,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=13%2C"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "아메리카노 M",
  "spec": "HOT, 500ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "아메리카노 M",
  "spec": "ICE, 675ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "아메리카노 D",
  "spec": "HOT, 500ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "아메리카노 D",
  "spec": "ICE, 675ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "믹스커피",
  "spec": "HOT, 500ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "믹스커피",
  "spec": "ICE, 675ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "카페라떼",
  "spec": "HOT, 500ml",
  "totalG": 14,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "카페라떼",
  "spec": "ICE, 675ml",
  "totalG": 8.3,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "카푸치노",
  "spec": "HOT, 500ml",
  "totalG": 12,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "카푸치노",
  "spec": "ICE, 675ml",
  "totalG": 7,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "바닐라라떼",
  "spec": "HOT, 500ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "바닐라라떼",
  "spec": "ICE, 675ml",
  "totalG": 23,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "헤이즐넛라떼",
  "spec": "HOT, 500ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "헤이즐넛라떼",
  "spec": "ICE, 675ml",
  "totalG": 29,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "카라멜마끼아또",
  "spec": "HOT, 500ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "카라멜마끼아또",
  "spec": "ICE, 675ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "연유라떼",
  "spec": "ICE, 675ml",
  "totalG": 41,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "하이슈페너",
  "spec": "ICE, 225ml",
  "totalG": 21,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 }
];
const ROWS_1: ReportRow[] = [
 {
  "brand": "hio",
  "category": "커피",
  "name": "카페모카",
  "spec": "HOT, 500ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "카페모카",
  "spec": "ICE, 675ml",
  "totalG": 37,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "딥바닐라라떼",
  "spec": "HOT, 500ml",
  "totalG": 39,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "딥바닐라라떼",
  "spec": "ICE, 500ml",
  "totalG": 27,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "저당바닐라라떼",
  "spec": "HOT, 500ml",
  "totalG": 14,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "커피",
  "name": "저당바닐라라떼",
  "spec": "ICE, 675ml",
  "totalG": 8,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 아메리카노",
  "spec": "HOT, 500ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 아메리카노",
  "spec": "ICE, 675ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 카페라떼",
  "spec": "HOT, 500ml",
  "totalG": 14,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 카페라떼",
  "spec": "ICE, 675ml",
  "totalG": 8,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 바닐라라떼",
  "spec": "HOT, 500ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 바닐라라떼",
  "spec": "ICE, 675ml",
  "totalG": 23,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 카라멜마끼아또",
  "spec": "HOT, 500ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 카라멜마끼아또",
  "spec": "ICE, 675ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 연유라떼",
  "spec": "HOT, 500ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "디카페인",
  "name": "디카페인 연유라떼",
  "spec": "ICE, 675ml",
  "totalG": 41,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "콜드브루",
  "spec": "HOT, 500ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "콜드브루",
  "spec": "ICE, 500ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "디카페인 콜드브루",
  "spec": "HOT, 500ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "디카페인 콜드브루",
  "spec": "ICE, 500ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "콜드브루 라떼",
  "spec": "ICE, 500ml",
  "totalG": 7,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "콜드브루 바닐라라떼",
  "spec": "ICE, 500ml",
  "totalG": 23,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "콜드브루 헤이즐넛라떼",
  "spec": "ICE, 500ml",
  "totalG": 27,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "콜드브루 카라멜라떼",
  "spec": "ICE, 500ml",
  "totalG": 33,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "콜드브루",
  "name": "콜드브루 연유라떼",
  "spec": "ICE, 500ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "버블티",
  "name": "흑당밀크버블린",
  "spec": "온도 미기재, 675ml",
  "totalG": 60,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "버블티",
  "name": "타로밀크버블린",
  "spec": "온도 미기재, 675ml",
  "totalG": 56,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "버블티",
  "name": "홍차밀크버블린",
  "spec": "온도 미기재, 675ml",
  "totalG": 51,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "플레인요거트스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 74,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "딸기요거트스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 85,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "망고요거트스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 85,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "블루베리요거트스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 106,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "자몽망고요거트스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 108,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "한라봉스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 68,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "자몽쉘스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 83,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "딸기키위스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 51,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "스무디",
  "name": "베리망고스무디",
  "spec": "온도 미기재, 675ml",
  "totalG": 99,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "프라페",
  "name": "자바초코칩프라페",
  "spec": "온도 미기재, 675ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "프라페",
  "name": "민트초코칩프라페",
  "spec": "온도 미기재, 675ml",
  "totalG": 70,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "프라페",
  "name": "폭탄초코칩프라페",
  "spec": "온도 미기재, 675ml",
  "totalG": 95,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "프라페",
  "name": "쿠키&크림프라페",
  "spec": "온도 미기재, 675ml",
  "totalG": 90,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "프라페",
  "name": "녹차프라페",
  "spec": "온도 미기재, 675ml",
  "totalG": 53,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "에이드",
  "name": "청포도에이드",
  "spec": "온도 미기재, 675ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "에이드",
  "name": "자몽에이드",
  "spec": "온도 미기재, 675ml",
  "totalG": 33,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "에이드",
  "name": "블루레몬에이드",
  "spec": "온도 미기재, 675ml",
  "totalG": 39,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "에이드",
  "name": "유자레몬에이드",
  "spec": "온도 미기재, 675ml",
  "totalG": 55,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "에이드",
  "name": "망고에이드",
  "spec": "온도 미기재, 675ml",
  "totalG": 38,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "에이드",
  "name": "베리에이드",
  "spec": "온도 미기재, 675ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "에이드",
  "name": "한라봉에이드",
  "spec": "온도 미기재, 675ml",
  "totalG": 47,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "티",
  "name": "아이스티복숭아",
  "spec": "온도 미기재, 675ml",
  "totalG": 46,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "티",
  "name": "제로아이스티복숭아",
  "spec": "온도 미기재, 675ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "시그니처",
  "name": "바다소금커피",
  "spec": "온도 미기재, 500ml",
  "totalG": 7,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "시그니처",
  "name": "바다소금라떼",
  "spec": "온도 미기재, 500ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "시그니처",
  "name": "딥카페라떼",
  "spec": "HOT, 500ml",
  "totalG": 17,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "논커피",
  "name": "녹차라떼",
  "spec": "HOT, 500ml",
  "totalG": 54,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "논커피",
  "name": "녹차라떼",
  "spec": "ICE, 675ml",
  "totalG": 50,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "논커피",
  "name": "고구마라떼",
  "spec": "HOT, 500ml",
  "totalG": 37,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "논커피",
  "name": "고구마라떼",
  "spec": "ICE, 675ml",
  "totalG": 32,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "논커피",
  "name": "초코라떼",
  "spec": "HOT, 500ml",
  "totalG": 37,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "논커피",
  "name": "초코라떼",
  "spec": "ICE, 675ml",
  "totalG": 32,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "논커피",
  "name": "홍차라떼",
  "spec": "HOT, 500ml",
  "totalG": 47,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "hio",
  "category": "논커피",
  "name": "홍차라떼",
  "spec": "ICE, 675ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://hiocoffee.com/sub/notice/view.html?dataSeq=5",
  "note": "공식 영양정보 이미지 표(2026.10.20 개정)"
 },
 {
  "brand": "ediya",
  "name": "흑임자 크림 라떼",
  "spec": "HOT, EX 컵 650ml",
  "totalG": 88,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=13%2C"
 },
 {
  "brand": "ediya",
  "name": "흑임자 크림 라떼",
  "spec": "ICED, L 컵 520ml",
  "totalG": 49,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=13%2C"
 },
 {
  "brand": "ediya",
  "name": "흑임자 크림 라떼",
  "spec": "ICED, EX 컵 670ml",
  "totalG": 77,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=13%2C"
 },
 {
  "brand": "ediya",
  "name": "밤 크림 라떼",
  "spec": "HOT, L 컵 520ml",
  "totalG": 51,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=13%2C"
 },
 {
  "brand": "ediya",
  "name": "밤 크림 라떼",
  "spec": "HOT, EX 컵 650ml",
  "totalG": 72,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=13%2C"
 },
 {
  "brand": "ediya",
  "name": "밤 크림 라떼",
  "spec": "ICED, L 컵 520ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=13%2C"
 },
 {
  "brand": "ediya",
  "name": "밤 크림 라떼",
  "spec": "ICED, EX 컵 670ml",
  "totalG": 61,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=13%2C"
 },
 {
  "brand": "ediya",
  "name": "토피넛 플랫치노",
  "spec": "L 컵 520ml",
  "totalG": 46,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=&skeyword=%ED%86%A0%ED%94%BC%EB%84%9B"
 },
 {
  "brand": "ediya",
  "name": "토피넛 라떼",
  "spec": "HOT, EX 컵 650ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=&skeyword=%ED%86%A0%ED%94%BC%EB%84%9B"
 },
 {
  "brand": "ediya",
  "name": "흑당 콜드브루",
  "spec": "L 컵 520ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C13%2C14%2C15%2C16%2C71%2C83%2C132%2C&skeyword=%ED%9D%91%EB%8B%B9"
 },
 {
  "brand": "ediya",
  "name": "흑당 콜드브루",
  "spec": "EX 컵 670ml",
  "totalG": 63,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C13%2C14%2C15%2C16%2C71%2C83%2C132%2C&skeyword=%ED%9D%91%EB%8B%B9"
 },
 {
  "brand": "ediya",
  "name": "흑당 라떼",
  "spec": "ICED, L 컵 520ml",
  "totalG": 46,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C13%2C14%2C15%2C16%2C71%2C83%2C132%2C&skeyword=%ED%9D%91%EB%8B%B9"
 },
 {
  "brand": "ediya",
  "name": "흑당 라떼",
  "spec": "ICED, EX 컵 670ml",
  "totalG": 65,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C13%2C14%2C15%2C16%2C71%2C83%2C132%2C&skeyword=%ED%9D%91%EB%8B%B9"
 },
 {
  "brand": "ediya",
  "name": "버블 흑당 라떼",
  "spec": "ICED, L 컵 520ml",
  "totalG": 50,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C13%2C14%2C15%2C16%2C71%2C83%2C132%2C&skeyword=%ED%9D%91%EB%8B%B9"
 },
 {
  "brand": "ediya",
  "name": "버블 흑당 라떼",
  "spec": "ICED, EX 컵 670ml",
  "totalG": 73,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C13%2C14%2C15%2C16%2C71%2C83%2C132%2C&skeyword=%ED%9D%91%EB%8B%B9"
 },
 {
  "brand": "ediya",
  "name": "민트 모카",
  "spec": "HOT, L 컵 520ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C&skeyword="
 },
 {
  "brand": "ediya",
  "name": "민트 모카",
  "spec": "HOT, EX 컵 650ml",
  "totalG": 62,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C&skeyword="
 },
 {
  "brand": "ediya",
  "name": "민트 모카",
  "spec": "ICED, L 컵 520ml",
  "totalG": 38,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C&skeyword="
 },
 {
  "brand": "ediya",
  "name": "민트 모카",
  "spec": "ICED, EX 컵 670ml",
  "totalG": 52,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C&skeyword="
 },
 {
  "brand": "ediya",
  "name": "헤이즐넛 아메리카노",
  "spec": "HOT, EX 컵 650ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C&skeyword="
 },
 {
  "brand": "ediya",
  "name": "시그니처 라떼",
  "spec": "HOT, L 컵 520ml",
  "totalG": 13,
  "grade": "official",
  "sourceUrl": "https://www.ediya.com/contents/drink.html?chked_val=12%2C&skeyword="
 },
 {
  "brand": "oozy",
  "name": "딥 카페라떼",
  "spec": "ICE, 591ml",
  "totalG": 9.1,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=sq43IN4igThn",
  "note": "매장 후기, 공식 원문 미대조"
 },
 {
  "brand": "oozy",
  "name": "딥 말차라떼",
  "spec": "ICE, 591ml",
  "totalG": 34.6,
  "grade": "secondary",
  "sourceUrl": "https://www.diningcode.com/profile.php?rid=sq43IN4igThn",
  "note": "매장 후기, 공식 원문 미대조"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "원조커피",
  "spec": "ICED, 컵 660ml",
  "totalG": 68.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "아이스티샷추가(아샷추)",
  "spec": "컵 660ml",
  "totalG": 63,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "바닐라라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 29,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "시그니처 딥크림라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 20.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "시그니처 딥크림라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 12.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 시그니처 딥크림라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 19,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 시그니처 딥크림라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 12.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "스몰사이즈 시그니처 딥크림라떼",
  "spec": "ICED, 컵 440ml",
  "totalG": 7.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 스몰사이즈 시그니처 딥크림라떼",
  "spec": "ICED, 컵 440ml",
  "totalG": 7.7,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "챔피언스 블랙 벨벳 라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 42.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "챔피언스 블랙 벨벳 라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 31.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 챔피언스 블랙 벨벳 라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 40.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 챔피언스 블랙 벨벳 라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 28.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "에어폼 아메리카노",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "더블에스프레소",
  "spec": "컵 60ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 더블에스프레소",
  "spec": "컵 60ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "아메리카노",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "아메리카노",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 아메리카노",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 아메리카노",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "원조커피",
  "spec": "HOT, 컵 510ml",
  "totalG": 69.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "아이스티샷 망고추가(아샷망추)",
  "spec": "컵 660ml",
  "totalG": 72,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 아이스티샷추가(아샷추)",
  "spec": "컵 660ml",
  "totalG": 58,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 아이스티샷 망고추가(아샷망추)",
  "spec": "컵 660ml",
  "totalG": 72,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "코코넛카페라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 48.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "코코넛카페라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 36.7,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "코코넛커피스무디",
  "spec": "컵 660ml",
  "totalG": 61.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 코코넛카페라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 50.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 코코넛카페라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 36.7,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 코코넛커피스무디",
  "spec": "컵 660ml",
  "totalG": 58.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "꿀아메리카노",
  "spec": "HOT, 컵 510ml",
  "totalG": 30,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "꿀아메리카노",
  "spec": "ICED, 컵 660ml",
  "totalG": 27,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 꿀아메리카노",
  "spec": "HOT, 컵 510ml",
  "totalG": 27.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 꿀아메리카노",
  "spec": "ICED, 컵 660ml",
  "totalG": 25.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "헤이즐넛아메리카노",
  "spec": "HOT, 컵 510ml",
  "totalG": 21,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "헤이즐넛아메리카노",
  "spec": "ICED, 컵 660ml",
  "totalG": 19,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 헤이즐넛 아메리카노",
  "spec": "HOT, 컵 510ml",
  "totalG": 19.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 헤이즐넛 아메리카노",
  "spec": "ICED, 컵 660ml",
  "totalG": 17,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "헤이즐넛라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 31,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "헤이즐넛라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 21,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 헤이즐넛라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 26.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 헤이즐넛라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 20.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "달달연유라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "달달연유라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 달달연유라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 48.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 달달연유라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 42.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "카페라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "카페라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 카페라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 9.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 카페라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 8.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "흑당버블 카페라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 흑당버블 카페라떼",
  "spec": "컵 660ml",
  "totalG": 43.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "바닐라라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 29,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 바닐라라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 33.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 바닐라라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 24.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "카페모카",
  "spec": "HOT, 컵 510ml",
  "totalG": 30,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "카페모카",
  "spec": "ICED, 컵 660ml",
  "totalG": 24,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 카페모카",
  "spec": "HOT, 컵 510ml",
  "totalG": 36,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 카페모카",
  "spec": "ICED, 컵 660ml",
  "totalG": 26,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "카라멜마키아또",
  "spec": "HOT, 컵 510ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "카라멜마키아또",
  "spec": "ICED, 컵 660ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 카라멜 마키아또",
  "spec": "HOT, 컵 510ml",
  "totalG": 36.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 카라멜 마키아또",
  "spec": "ICED, 컵 660ml",
  "totalG": 41.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "바나나 카페라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 38,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "바나나 카페라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 31,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 바나나카페라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 34.2,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 바나나카페라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 35.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "바나나 커피쉐이크",
  "spec": "컵 660ml",
  "totalG": 65.2,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 바나나커피쉐이크",
  "spec": "컵 660ml",
  "totalG": 68.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "아이스크림카페라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 26,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "아이스크림바닐라라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "아이스크림카페모카",
  "spec": "ICED, 컵 660ml",
  "totalG": 41,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 아이스크림 카페라떼",
  "spec": "컵 660ml",
  "totalG": 22.2,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 아이스크림 바닐라라떼",
  "spec": "컵 660ml",
  "totalG": 47.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 아이스크림카페모카",
  "spec": "ICED, 컵 660ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "콜드브루",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "콜드브루",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 콜드브루",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 콜드브루",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "크리미 콜드브루 바닐라",
  "spec": "컵 660ml",
  "totalG": 24,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "크리미 콜드브루 카라멜",
  "spec": "컵 660ml",
  "totalG": 22,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 크리미 콜드브루 바닐라",
  "spec": "컵 660ml",
  "totalG": 24,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 크리미 콜드브루 카라멜",
  "spec": "컵 660ml",
  "totalG": 20,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "콜드브루라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "콜드브루라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 11,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 콜드브루라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 4.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 콜드브루라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 6.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "콜드브루 연유라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "콜드브루 연유라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 47,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 콜드브루 연유라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 콜드브루 연유라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 45.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "콜드브루 흑당라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 38,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "콜드브루 흑당라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 콜드브루 흑당라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 44.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 콜드브루 흑당라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 43.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "빽사이즈 아메리카노",
  "spec": "ICED, 컵 990ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "빽사이즈 카페라떼",
  "spec": "ICED, 컵 990ml",
  "totalG": 8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 빽사이즈 아메리카노",
  "spec": "ICED, 컵 990ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 빽사이즈 카페라떼",
  "spec": "ICED, 컵 990ml",
  "totalG": 7.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "빽사이즈 원조커피",
  "spec": "ICED, 컵 990ml",
  "totalG": 95.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "빽사이즈 바닐라라떼",
  "spec": "ICED, 컵 990ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 빽사이즈 바닐라라떼",
  "spec": "ICED, 컵 990ml",
  "totalG": 41.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "빽사이즈 아이스티샷추가",
  "spec": "ICED, 컵 990ml",
  "totalG": 79,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "빽사이즈 아이스티샷 망고추가",
  "spec": "ICED, 컵 990ml",
  "totalG": 105,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 빽사이즈 아이스티샷추가",
  "spec": "ICED, 컵 990ml",
  "totalG": 78,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "커피",
  "name": "디카페인 빽사이즈 아이스티샷 망고추가",
  "spec": "컵 990ml",
  "totalG": 107,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_coffee/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "블랙 벨벳 말차라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 51.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "꿀밤라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 50.7,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "미숫가루",
  "spec": "컵 660ml",
  "totalG": 25.26,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "호지차라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 47.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "호지차라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 34.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "우바홍차",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기 '불검출'(검출 한계 미확인)"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "우바홍차",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기 '불검출'(검출 한계 미확인)"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "리치루이보스티",
  "spec": "HOT, 컵 510ml",
  "totalG": 38.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "리치루이보스티",
  "spec": "ICED, 컵 660ml",
  "totalG": 28.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "자몽블랙티",
  "spec": "HOT, 컵 510ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "자몽블랙티",
  "spec": "ICED, 컵 660ml",
  "totalG": 37.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "레몬블랙티",
  "spec": "HOT, 컵 510ml",
  "totalG": 56.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "레몬블랙티",
  "spec": "ICED, 컵 660ml",
  "totalG": 54.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "사과유자티",
  "spec": "HOT, 컵 510ml",
  "totalG": 45.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "사과유자티",
  "spec": "ICED, 컵 660ml",
  "totalG": 41.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "블랙 벨벳 말차라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 67.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "포도주스",
  "spec": "컵 660ml",
  "totalG": 61.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "복숭아주스",
  "spec": "컵 660ml",
  "totalG": 60.7,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "골드 키위 주스",
  "spec": "컵 660ml",
  "totalG": 50.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "김천 자두 주스",
  "spec": "컵 660ml",
  "totalG": 93,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "사과젤리 리치스무디",
  "spec": "컵 660ml",
  "totalG": 60.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "사과젤리 복숭아스무디",
  "spec": "컵 660ml",
  "totalG": 48.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "사과젤리 청포도스무디",
  "spec": "컵 660ml",
  "totalG": 55.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "저당사과젤리 매실티",
  "spec": "ICED, 컵 660ml",
  "totalG": 0.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "저당사과젤리 매실에이드",
  "spec": "컵 660ml",
  "totalG": 0.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 매실티",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기 '불검출'(검출 한계 미확인)"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 매실티",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기 '불검출'(검출 한계 미확인)"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "복숭아 소다",
  "spec": "컵 660ml",
  "totalG": 79.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "자두스무디",
  "spec": "컵 660ml",
  "totalG": 67.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "애플스무디",
  "spec": "컵 660ml",
  "totalG": 74.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "수박망고아이스티",
  "spec": "컵 990ml",
  "totalG": 90.2,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 납작복숭아 아이스티",
  "spec": "컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기 '불검출'(검출 한계 미확인)"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 납작복숭아 아.샷.추",
  "spec": "컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기 '불검출'(검출 한계 미확인)"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 레몬티",
  "spec": "HOT, 컵 510ml",
  "totalG": 0.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 레몬티",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기 '불검출'(검출 한계 미확인)"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 레모네이드",
  "spec": "컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기 '불검출'(검출 한계 미확인)"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 자몽티",
  "spec": "HOT, 컵 510ml",
  "totalG": 0.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 자몽티",
  "spec": "ICED, 컵 660ml",
  "totalG": 0.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "제로슈거 자몽에이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 0.4,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "딸기복숭아 루이보스티",
  "spec": "컵 660ml",
  "totalG": 29,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "딸기앤쿠키 쉐이크",
  "spec": "컵 660ml",
  "totalG": 77,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "우리사과주스",
  "spec": "컵 660ml",
  "totalG": 39,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "사과당근주스",
  "spec": "컵 660ml",
  "totalG": 40,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "율무라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 39,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "율무라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "율무아몬드라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "율무아몬드라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "메리 더블넛츠 초코라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 51,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "골든자바칩 스무디",
  "spec": "컵 660ml",
  "totalG": 96,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "콤부차 샤인머스캣",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "애사비",
  "spec": "ICED, 컵 660ml",
  "totalG": 0.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "블루레몬에이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 69,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "복숭아 아이스티",
  "spec": "컵 660ml",
  "totalG": 59.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "아망추 (아이스티 + 망고추가)",
  "spec": "컵 660ml",
  "totalG": 60,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "우리수박주스",
  "spec": "컵 660ml",
  "totalG": 53,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "망고스무디",
  "spec": "ICED, 컵 660ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "파인애플스무디",
  "spec": "ICED, 컵 660ml",
  "totalG": 76,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "패션후르츠스무디",
  "spec": "ICED, 컵 660ml",
  "totalG": 82,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "망고패션스무디",
  "spec": "ICED, 컵 660ml",
  "totalG": 91,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "뱅쇼",
  "spec": "HOT, 컵 510ml",
  "totalG": 54.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "뱅쇼",
  "spec": "ICED, 컵 660ml",
  "totalG": 52.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "우리쌀라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 37.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "우리쌀라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 45.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "대추차",
  "spec": "HOT, 컵 510ml",
  "totalG": 39.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "대추차",
  "spec": "ICED, 컵 660ml",
  "totalG": 51.9,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "쌍화차",
  "spec": "HOT, 컵 510ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "쌍화차",
  "spec": "ICED, 컵 660ml",
  "totalG": 57,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "대추라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 70.7,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "원문 용량 표기가 '510m'"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "대추라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 55.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "쌍화라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 51.39,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "쌍화라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 64.38,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "아임파인민트티",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "아임파인민트티",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "쿨라임스무디",
  "spec": "컵 660ml",
  "totalG": 89,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "쿨라임에이드",
  "spec": "컵 660ml",
  "totalG": 47,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "수정과",
  "spec": "HOT, 컵 510ml",
  "totalG": 67.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "수정과",
  "spec": "ICED, 컵 660ml",
  "totalG": 64.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "식혜",
  "spec": "ICED, 컵 660ml",
  "totalG": 66.2,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "고구마라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 86.7,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "고구마라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 60.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "꿀밤라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 54.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "꿀밤스무디",
  "spec": "컵 660ml",
  "totalG": 51.2,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "고구마스무디",
  "spec": "컵 660ml",
  "totalG": 75.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "바나나 라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 37,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "바나나 라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "바나나 밀크쉐이크",
  "spec": "컵 660ml",
  "totalG": 67.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "퐁당치노(바닐라)",
  "spec": "컵 660ml",
  "totalG": 60,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "퐁당치노(원조커피)",
  "spec": "컵 660ml",
  "totalG": 66.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "퐁당치노(미숫가루)",
  "spec": "컵 660ml",
  "totalG": 74,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "초코라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 45.47,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "초코라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 62.86,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "말차라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 53.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "말차라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 37.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "민트초코라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 91,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "민트초코라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 68.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "토피넛라떼",
  "spec": "HOT, 컵 510ml",
  "totalG": 18,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "토피넛라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 15.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "체리콕콕",
  "spec": "ICED, 컵 660ml",
  "totalG": 72,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "밀크티",
  "spec": "HOT, 컵 510ml",
  "totalG": 32.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "밀크티",
  "spec": "ICED, 컵 660ml",
  "totalG": 38.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "흑당버블 밀크티",
  "spec": "ICED, 컵 660ml",
  "totalG": 60,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "페퍼민트티",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "페퍼민트티",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "황금캐모마일티",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "황금캐모마일티",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "레몬티",
  "spec": "HOT, 컵 510ml",
  "totalG": 68.08,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "레몬티",
  "spec": "ICED, 컵 660ml",
  "totalG": 66.13,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "피치우롱스위티",
  "spec": "HOT, 컵 510ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "피치우롱스위티",
  "spec": "ICED, 컵 660ml",
  "totalG": 32,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 }
];
const ROWS_2: ReportRow[] = [
 {
  "brand": "paiks",
  "category": "음료",
  "name": "우롱티",
  "spec": "HOT, 컵 510ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "우롱티",
  "spec": "ICED, 컵 660ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "유자티",
  "spec": "HOT, 컵 510ml",
  "totalG": 69,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "유자티",
  "spec": "ICED, 컵 660ml",
  "totalG": 64,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "자몽티",
  "spec": "HOT, 컵 510ml",
  "totalG": 64.88,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "자몽티",
  "spec": "ICED, 컵 660ml",
  "totalG": 56.73,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "청포도플라워",
  "spec": "ICED, 컵 660ml",
  "totalG": 55.26,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "딸기에이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 39.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "레모네이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 60,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "청포도에이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 54,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "깔라만시에이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 48.84,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "유자에이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 62,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "자몽에이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 58.88,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "복숭아에이드",
  "spec": "ICED, 컵 660ml",
  "totalG": 54,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "파인애플 주스",
  "spec": "ICED, 컵 660ml",
  "totalG": 32,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "토마토 주스",
  "spec": "ICED, 컵 660ml",
  "totalG": 41.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "딸기 주스",
  "spec": "ICED, 컵 660ml",
  "totalG": 42.31,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "망고 주스",
  "spec": "ICED, 컵 660ml",
  "totalG": 37,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "블루베리 주스",
  "spec": "ICED, 컵 660ml",
  "totalG": 49,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/",
  "note": "공식 표기에 단위 없음"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "블루베리요거트스무디",
  "spec": "ICED, 컵 660ml",
  "totalG": 93.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "밀크쉐이크",
  "spec": "ICED, 컵 660ml",
  "totalG": 52,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "플레인요거트스무디",
  "spec": "ICED, 컵 660ml",
  "totalG": 89.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "딸기요거트스무디",
  "spec": "ICED, 컵 660ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "빽사이즈 딸기라떼",
  "spec": "ICED, 컵 990ml",
  "totalG": 80,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "빽사이즈 미숫가루",
  "spec": "ICED, 컵 990ml",
  "totalG": 48,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "빽사이즈 식혜",
  "spec": "ICED, 컵 990ml",
  "totalG": 105,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "빽사이즈 초코라떼",
  "spec": "ICED, 컵 990ml",
  "totalG": 90,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "빽사이즈 달콤아이스티",
  "spec": "ICED, 컵 990ml",
  "totalG": 95,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "빽사이즈 아망추",
  "spec": "컵 990ml",
  "totalG": 118,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "음료",
  "name": "딸기라떼",
  "spec": "ICED, 컵 660ml",
  "totalG": 49,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_drink/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "원조빽스치노(SOFT)",
  "spec": "컵 660ml",
  "totalG": 84.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "딸기바나나빽스치노(SOFT)",
  "spec": "컵 660ml",
  "totalG": 138,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "초코바나나빽스치노(SOFT)",
  "spec": "컵 660ml",
  "totalG": 117,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "블랙 벨벳 자바칩빽스치노",
  "spec": "컵 660ml",
  "totalG": 49.3,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "블랙 벨벳 자바칩빽스치노 소프트",
  "spec": "컵 660ml",
  "totalG": 59.8,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "디카페인 블랙 벨벳 자바칩빽스치노",
  "spec": "컵 660ml",
  "totalG": 48,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "디카페인 블랙 벨벳 자바칩빽스치노 소프트",
  "spec": "컵 660ml",
  "totalG": 58.5,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "피스타치오 빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 63.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "원조빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 73.6,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "딸기바나나빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 93,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "초코바나나빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 84,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "딸기 빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 86,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "딸기 빽스치노(SOFT)",
  "spec": "컵 660ml",
  "totalG": 98,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "말차빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 90.44,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "말차빽스치노(SOFT)",
  "spec": "컵 660ml",
  "totalG": 103,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "민트초코빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 93.7,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "민트초코빽스치노(SOFT)",
  "spec": "컵 660ml",
  "totalG": 104.1,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "쿠키크런치빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 93,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "쿠키크런치빽스치노(SOFT)",
  "spec": "컵 660ml",
  "totalG": 103,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "초코빽스치노(BASIC)",
  "spec": "컵 660ml",
  "totalG": 92,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "paiks",
  "category": "빽스치노",
  "name": "초코빽스치노(SOFT)",
  "spec": "컵 660ml",
  "totalG": 103,
  "grade": "official",
  "sourceUrl": "https://paikdabang.com/menu/menu_ccino/"
 },
 {
  "brand": "mammoth",
  "name": "아메리카노",
  "spec": "HOT, 16oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "아메리카노",
  "spec": "ICE, 22oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "꿀 커피",
  "spec": "HOT, 16oz",
  "totalG": 20.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "꿀 커피",
  "spec": "ICE, 22oz",
  "totalG": 20.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "카페 라떼",
  "spec": "HOT, 16oz",
  "totalG": 14.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "카페 라떼",
  "spec": "ICE, 22oz",
  "totalG": 10.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "시그니처 라떼",
  "spec": "HOT, 16oz",
  "totalG": 22.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "시그니처 라떼",
  "spec": "ICE, 22oz",
  "totalG": 16.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "골든 코코넛 라떼",
  "spec": "HOT, 16oz",
  "totalG": 19.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "골든 코코넛 라떼",
  "spec": "ICE, 22oz",
  "totalG": 14.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "꿀 라떼",
  "spec": "HOT, 16oz",
  "totalG": 34.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "꿀 라떼",
  "spec": "ICE, 22oz",
  "totalG": 31.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "바닐라 라떼",
  "spec": "HOT, 16oz",
  "totalG": 38.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "바닐라 라떼",
  "spec": "ICE, 22oz",
  "totalG": 35.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사, 개별 메뉴 페이지는 ICE 22oz 33.56g로 다르게 표기"
 },
 {
  "brand": "mammoth",
  "name": "아몬드 라떼",
  "spec": "HOT, 16oz",
  "totalG": 38.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "아몬드 라떼",
  "spec": "ICE, 22oz",
  "totalG": 35.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "카페 모카",
  "spec": "HOT, 16oz",
  "totalG": 35.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "카페 모카",
  "spec": "ICE, 22oz",
  "totalG": 32.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "헤이즐넛 커피",
  "spec": "HOT, 16oz",
  "totalG": 24.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "헤이즐넛 커피",
  "spec": "ICE, 22oz",
  "totalG": 24.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "헤이즐넛 라떼",
  "spec": "HOT, 16oz",
  "totalG": 39.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "헤이즐넛 라떼",
  "spec": "ICE, 22oz",
  "totalG": 35.5,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "헤이즐넛 모카",
  "spec": "HOT, 16oz",
  "totalG": 45.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "헤이즐넛 모카",
  "spec": "ICE, 22oz",
  "totalG": 42.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "베트남 연유 커피",
  "spec": "HOT, 16oz",
  "totalG": 57,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "베트남 연유 커피",
  "spec": "ICE, 22oz",
  "totalG": 74.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "믹스 커피",
  "spec": "HOT, 16oz",
  "totalG": 48.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "믹스 커피",
  "spec": "ICE, 22oz",
  "totalG": 48.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "솔티드 카라멜 마키아토",
  "spec": "HOT, 16oz",
  "totalG": 48,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "솔티드 카라멜 마키아토",
  "spec": "ICE, 22oz",
  "totalG": 44.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "아샷추 복숭아 아이스티",
  "spec": "ICE, 22oz",
  "totalG": 49.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "아인슈페너 커피",
  "spec": "ICE, 14oz",
  "totalG": 9.6,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "아인슈페너 라떼",
  "spec": "ICE, 14oz",
  "totalG": 15,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "바닐라 크럼블 아이스크림 라떼",
  "spec": "ICE, 14oz",
  "totalG": 43.5,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 아메리카노",
  "spec": "HOT, 16oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 아메리카노",
  "spec": "ICE, 22oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 꿀 커피",
  "spec": "HOT, 16oz",
  "totalG": 20.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 꿀 커피",
  "spec": "ICE, 22oz",
  "totalG": 20.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 카페 라떼",
  "spec": "HOT, 16oz",
  "totalG": 14.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 카페 라떼",
  "spec": "ICE, 22oz",
  "totalG": 10.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 시그니처 라떼",
  "spec": "HOT, 16oz",
  "totalG": 22.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 시그니처 라떼",
  "spec": "ICE, 22oz",
  "totalG": 16.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 꿀 라떼",
  "spec": "HOT, 16oz",
  "totalG": 34.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 꿀 라떼",
  "spec": "ICE, 22oz",
  "totalG": 31.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 바닐라 라떼",
  "spec": "HOT, 16oz",
  "totalG": 38.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 바닐라 라떼",
  "spec": "ICE, 22oz",
  "totalG": 35.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 아몬드 라떼",
  "spec": "HOT, 16oz",
  "totalG": 38.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 아몬드 라떼",
  "spec": "ICE, 22oz",
  "totalG": 35.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 카페 모카",
  "spec": "HOT, 16oz",
  "totalG": 35.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 카페 모카",
  "spec": "ICE, 22oz",
  "totalG": 32.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 헤이즐넛 커피",
  "spec": "HOT, 16oz",
  "totalG": 24.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 헤이즐넛 커피",
  "spec": "ICE, 22oz",
  "totalG": 24.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 헤이즐넛 라떼",
  "spec": "HOT, 16oz",
  "totalG": 39.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 헤이즐넛 라떼",
  "spec": "ICE, 22oz",
  "totalG": 35.5,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 헤이즐넛 모카",
  "spec": "HOT, 16oz",
  "totalG": 45.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 헤이즐넛 모카",
  "spec": "ICE, 22oz",
  "totalG": 42.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 베트남 연유 커피",
  "spec": "HOT, 16oz",
  "totalG": 57,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 베트남 연유 커피",
  "spec": "ICE, 22oz",
  "totalG": 74.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 솔티드 카라멜 마키아토",
  "spec": "HOT, 16oz",
  "totalG": 48,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 솔티드 카라멜 마키아토",
  "spec": "ICE, 22oz",
  "totalG": 44.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "콜드브루",
  "spec": "HOT, 16oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "콜드브루",
  "spec": "ICE, 22oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "콜드브루 라떼",
  "spec": "HOT, 16oz",
  "totalG": 14.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "콜드브루 라떼",
  "spec": "ICE, 22oz",
  "totalG": 10.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 콜드브루",
  "spec": "HOT, 16oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 콜드브루",
  "spec": "ICE, 22oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 콜드브루 라떼",
  "spec": "HOT, 16oz",
  "totalG": 14.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 콜드브루 라떼",
  "spec": "ICE, 22oz",
  "totalG": 10.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 돌체 콜드브루 라떼",
  "spec": "HOT, 16oz",
  "totalG": 48.6,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 돌체 콜드브루 라떼",
  "spec": "ICE, 22oz",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 달고나 콜드브루 라떼",
  "spec": "HOT, 16oz",
  "totalG": 54.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "디카페인 달고나 콜드브루 라떼",
  "spec": "ICE, 22oz",
  "totalG": 51.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "레몬 토닉 콜드브루",
  "spec": "ICE, 22oz",
  "totalG": 53.2,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "초코 라떼",
  "spec": "HOT, 16oz",
  "totalG": 41.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "초코 라떼",
  "spec": "ICE, 22oz",
  "totalG": 38.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "말차 클래식 라떼",
  "spec": "HOT, 16oz",
  "totalG": 48.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "말차 클래식 라떼",
  "spec": "ICE, 22oz",
  "totalG": 45.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "고구마 라떼",
  "spec": "HOT, 16oz",
  "totalG": 45.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "고구마 라떼",
  "spec": "ICE, 22oz",
  "totalG": 42.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "토피넛 라떼",
  "spec": "HOT, 16oz",
  "totalG": 37.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "토피넛 라떼",
  "spec": "ICE, 22oz",
  "totalG": 34.2,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "딸기 라떼",
  "spec": "ICE, 22oz",
  "totalG": 73.5,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "곡물 라떼",
  "spec": "HOT, 16oz",
  "totalG": 27,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "곡물 라떼",
  "spec": "ICE, 22oz",
  "totalG": 26.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "로얄 밀크티",
  "spec": "HOT, 16oz",
  "totalG": 39.6,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "로얄 밀크티",
  "spec": "ICE, 22oz",
  "totalG": 36,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "유자 티 / 에이드",
  "spec": "HOT, 16oz",
  "totalG": 55,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "유자 티 / 에이드",
  "spec": "ICE, 22oz",
  "totalG": 70.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "한라봉 티 / 에이드",
  "spec": "HOT, 16oz",
  "totalG": 50.5,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "한라봉 티 / 에이드",
  "spec": "ICE, 22oz",
  "totalG": 65.6,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "자몽 티 / 에이드",
  "spec": "HOT, 16oz",
  "totalG": 31.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "자몽 티 / 에이드",
  "spec": "ICE, 22oz",
  "totalG": 58.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "자몽허니 블랙티",
  "spec": "HOT, 16oz",
  "totalG": 37,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "자몽허니 블랙티",
  "spec": "ICE, 22oz",
  "totalG": 37,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "블루레몬 티 / 에이드",
  "spec": "HOT, 16oz",
  "totalG": 53.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "블루레몬 티 / 에이드",
  "spec": "ICE, 22oz",
  "totalG": 71.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "장수 오미자 티 / 에이드",
  "spec": "HOT, 16oz",
  "totalG": 24.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "장수 오미자 티 / 에이드",
  "spec": "ICE, 22oz",
  "totalG": 51.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "레몬밤 민트티",
  "spec": "HOT, 16oz",
  "totalG": 46.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "레몬밤 민트티",
  "spec": "ICE, 22oz",
  "totalG": 46.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "히비스커스 유자티",
  "spec": "HOT, 16oz",
  "totalG": 44.2,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "히비스커스 유자티",
  "spec": "ICE, 22oz",
  "totalG": 44.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "지리산 청매실티",
  "spec": "HOT, 16oz",
  "totalG": 42.6,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "지리산 청매실티",
  "spec": "ICE, 22oz",
  "totalG": 42.6,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "캐모마일티",
  "spec": "HOT, 16oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "캐모마일티",
  "spec": "ICE, 22oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "페퍼민트티",
  "spec": "HOT, 16oz",
  "totalG": 0.6,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "페퍼민트티",
  "spec": "ICE, 22oz",
  "totalG": 0.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "얼그레이티",
  "spec": "HOT, 16oz",
  "totalG": 0.2,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "얼그레이티",
  "spec": "ICE, 22oz",
  "totalG": 0.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "레몬&오렌지 홍차티",
  "spec": "HOT, 16oz",
  "totalG": 0.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "레몬&오렌지 홍차티",
  "spec": "ICE, 22oz",
  "totalG": 0.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "애플 히비스커스티",
  "spec": "HOT, 16oz",
  "totalG": 0.2,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "애플 히비스커스티",
  "spec": "ICE, 22oz",
  "totalG": 0.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "오렌지 루이보스티",
  "spec": "HOT, 16oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "오렌지 루이보스티",
  "spec": "ICE, 22oz",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "청포도 에이드",
  "spec": "ICE, 22oz",
  "totalG": 57.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "깔라만시 에이드",
  "spec": "ICE, 22oz",
  "totalG": 43.5,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "제로 체리콕 에이드",
  "spec": "ICE, 22oz",
  "totalG": 0.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "매머드 에이드",
  "spec": "ICE, 32oz",
  "totalG": 87.3,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "플레인 요거트 스무디",
  "spec": "ICE, 22oz",
  "totalG": 51.9,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "딸기 요거트 스무디",
  "spec": "ICE, 22oz",
  "totalG": 70.2,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "블루베리 요거트 스무디",
  "spec": "ICE, 22oz",
  "totalG": 68.7,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "밀크쉐이크",
  "spec": "ICE, 22oz",
  "totalG": 46.6,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "딸기 밀크쉐이크",
  "spec": "ICE, 22oz",
  "totalG": 74.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "피넛버터 밀크쉐이크",
  "spec": "ICE, 22oz",
  "totalG": 59.5,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "곡물 쉐이크",
  "spec": "ICE, 22oz",
  "totalG": 56.5,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "민트 초코 프라페",
  "spec": "ICE, 22oz",
  "totalG": 66,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "자바칩 프라페",
  "spec": "ICE, 22oz",
  "totalG": 85.1,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "오레오 초코 프라페",
  "spec": "ICE, 22oz",
  "totalG": 68.8,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "mammoth",
  "name": "초코 프라페",
  "spec": "ICE, 22oz",
  "totalG": 81.4,
  "grade": "official",
  "sourceUrl": "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129",
  "note": "공식 영양성분표 2026.10.08 일부 전사"
 },
 {
  "brand": "tenpercent",
  "name": "다크 아메리카노",
  "spec": "HOT, 384ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "다크 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "미디엄 아메리카노",
  "spec": "HOT, 384ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "미디엄 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "디카페인 아메리카노",
  "spec": "HOT, 384ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "디카페인 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "카페라떼",
  "spec": "HOT, 384ml",
  "totalG": 12.99,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "카페라떼",
  "spec": "ICE, 473ml",
  "totalG": 7.84,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "아인슈페너",
  "spec": "HOT, 384ml",
  "totalG": 20.57,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "아인슈페너",
  "spec": "ICE, 473ml",
  "totalG": 18.3,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "바닐라빈라떼",
  "spec": "HOT, 384ml",
  "totalG": 33.16,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "바닐라빈라떼",
  "spec": "ICE, 473ml",
  "totalG": 24.46,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "돌체라떼",
  "spec": "HOT, 384ml",
  "totalG": 38.97,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "돌체라떼",
  "spec": "ICE, 473ml",
  "totalG": 28.04,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "카페모카",
  "spec": "HOT, 384ml",
  "totalG": 34.74,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "카페모카",
  "spec": "ICE, 473ml",
  "totalG": 22.7,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "콜드브루",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "디카페인 콜드브루",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "돌체 콜드브루라떼",
  "spec": "ICE, 473ml",
  "totalG": 29.85,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "디카페인 돌체 콜드브루라떼",
  "spec": "ICE, 473ml",
  "totalG": 29.26,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "토닉커피",
  "spec": "ICE, 473ml",
  "totalG": 26.36,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "쇼콜라프레소",
  "spec": "온도·제공량 미표기",
  "totalG": 16.07,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "솔티드밀크카라멜",
  "spec": "ICE, 473ml",
  "totalG": 33.62,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "플랫화이트",
  "spec": "ICE, 473ml",
  "totalG": 6.17,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "텐라떼",
  "spec": "ICE, 473ml",
  "totalG": 22.58,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "시그니처라떼",
  "spec": "414ml",
  "totalG": 29,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "리얼초코",
  "spec": "HOT, 384ml",
  "totalG": 39.49,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "리얼초코",
  "spec": "ICE, 473ml",
  "totalG": 29.31,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "로얄밀크티",
  "spec": "HOT, 384ml",
  "totalG": 34.33,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "로얄밀크티",
  "spec": "ICE, 473ml",
  "totalG": 34.33,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "블랙자몽티",
  "spec": "HOT, 384ml",
  "totalG": 60.57,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "블랙자몽티",
  "spec": "ICE, 473ml",
  "totalG": 44.58,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "고흥유자차",
  "spec": "HOT, 384ml",
  "totalG": 71.98,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "허니레몬티",
  "spec": "HOT, 384ml",
  "totalG": 50.93,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "허니자몽티",
  "spec": "HOT, 384ml",
  "totalG": 66.87,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "레몬에이드",
  "spec": "ICE, 473ml",
  "totalG": 45.57,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "자몽에이드",
  "spec": "ICE, 473ml",
  "totalG": 47.47,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "오렌지에이드",
  "spec": "ICE, 473ml",
  "totalG": 36.56,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "아보카도바나나스무디",
  "spec": "ICE, 473ml",
  "totalG": 33.07,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "애플망고스무디",
  "spec": "ICE, 473ml",
  "totalG": 38.51,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "플레인 요거트 스무디",
  "spec": "ICE, 473ml",
  "totalG": 55.63,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "블루베리 요거트 스무디",
  "spec": "ICE, 473ml",
  "totalG": 70.08,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "스트로베리 요거트 스무디",
  "spec": "ICE, 473ml",
  "totalG": 63.1,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "제로 피치 스윗티",
  "spec": "ICE, 473ml",
  "totalG": 0.2,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "제로 석류 스윗티",
  "spec": "ICE, 473ml",
  "totalG": 0.6,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "tenpercent",
  "name": "제로 체리 콕",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인"
 },
 {
  "brand": "compose",
  "name": "에스프레소",
  "spec": "45ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아메리카노",
  "spec": "HOT, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아메리카노",
  "spec": "ICE, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 아메리카노",
  "spec": "ICE, 946ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "카페라떼",
  "spec": "HOT, 591ml",
  "totalG": 14,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "카페라떼",
  "spec": "ICE, 591ml",
  "totalG": 10,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "카푸치노",
  "spec": "HOT, 591ml",
  "totalG": 13,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "바닐라라떼",
  "spec": "HOT, 591ml",
  "totalG": 19,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "바닐라라떼",
  "spec": "ICE, 591ml",
  "totalG": 15,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "헤이즐넛라떼",
  "spec": "HOT, 591ml",
  "totalG": 19,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "헤이즐넛라떼",
  "spec": "ICE, 591ml",
  "totalG": 15,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "돌체라떼",
  "spec": "HOT, 591ml",
  "totalG": 39,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "돌체라떼",
  "spec": "ICE, 591ml",
  "totalG": 30,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "달고나라떼",
  "spec": "ICE, 591ml",
  "totalG": 46,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아샷추",
  "spec": "ICE, 591ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 아샷추",
  "spec": "ICE, 946ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 카페라떼",
  "spec": "ICE, 946ml",
  "totalG": 18,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 바닐라라떼",
  "spec": "ICE, 946ml",
  "totalG": 26,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 헤이즐넛라떼",
  "spec": "ICE, 946ml",
  "totalG": 26,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 돌체라떼",
  "spec": "ICE, 946ml",
  "totalG": 58,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "꿀 아메리카노",
  "spec": "HOT, 591ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "꿀 아메리카노",
  "spec": "ICE, 591ml",
  "totalG": 35,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "컴포즈 믹스커피",
  "spec": "ICE, 591ml",
  "totalG": 29,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "콜드브루",
  "spec": "HOT, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "콜드브루",
  "spec": "ICE, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "콜드브루라떼",
  "spec": "HOT, 591ml",
  "totalG": 13,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "콜드브루라떼",
  "spec": "ICE, 591ml",
  "totalG": 8,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인 콜드브루",
  "spec": "HOT, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인 콜드브루",
  "spec": "ICE, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인 콜드브루라떼",
  "spec": "HOT, 591ml",
  "totalG": 13,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인 콜드브루라떼",
  "spec": "ICE, 591ml",
  "totalG": 8,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인커피",
  "spec": "HOT, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인커피",
  "spec": "ICE, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 디카페인커피",
  "spec": "ICE, 946ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인라떼",
  "spec": "HOT, 591ml",
  "totalG": 14,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인라떼",
  "spec": "ICE, 591ml",
  "totalG": 10,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 디카페인라떼",
  "spec": "ICE, 946ml",
  "totalG": 18,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인바닐라라떼",
  "spec": "HOT, 591ml",
  "totalG": 19,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인바닐라라떼",
  "spec": "ICE, 591ml",
  "totalG": 15,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인헤이즐넛라떼",
  "spec": "HOT, 591ml",
  "totalG": 19,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인헤이즐넛라떼",
  "spec": "ICE, 591ml",
  "totalG": 15,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인돌체라떼",
  "spec": "HOT, 591ml",
  "totalG": 39,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인돌체라떼",
  "spec": "ICE, 591ml",
  "totalG": 30,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "더블초코라떼",
  "spec": "HOT, 591ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "더블초코라떼",
  "spec": "ICE, 591ml",
  "totalG": 58,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "곡물라떼",
  "spec": "HOT, 591ml",
  "totalG": 48,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "곡물라떼",
  "spec": "ICE, 591ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "그린티라떼",
  "spec": "HOT, 591ml",
  "totalG": 53,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "그린티라떼",
  "spec": "ICE, 591ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "쿠키초코라떼",
  "spec": "HOT, 591ml",
  "totalG": 75,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "쿠키초코라떼",
  "spec": "ICE, 591ml",
  "totalG": 73,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "밀크티",
  "spec": "HOT, 591ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "밀크티",
  "spec": "ICE, 591ml",
  "totalG": 32,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "흑당 라떼",
  "spec": "ICE, 591ml",
  "totalG": 47,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "흑당 버블 라떼",
  "spec": "ICE, 591ml",
  "totalG": 50,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딸기라떼",
  "spec": "ICE, 591ml",
  "totalG": 69,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "망고라떼",
  "spec": "ICE, 591ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "고구마라떼",
  "spec": "HOT, 591ml",
  "totalG": 51,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "고구마라떼",
  "spec": "ICE, 591ml",
  "totalG": 42,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "블루베리라떼",
  "spec": "ICE, 591ml",
  "totalG": 71,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "오렌지당근주스",
  "spec": "ICE, 591ml",
  "totalG": 37,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "키위주스",
  "spec": "ICE, 591ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딸기주스",
  "spec": "ICE, 591ml",
  "totalG": 50,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딸기스무디",
  "spec": "ICE, 591ml",
  "totalG": 106,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "망고스무디",
  "spec": "ICE, 591ml",
  "totalG": 98,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "블루베리스무디",
  "spec": "ICE, 591ml",
  "totalG": 93,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "플레인요거트스무디",
  "spec": "ICE, 591ml",
  "totalG": 60,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딸기요거트스무디",
  "spec": "ICE, 591ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "망고요거트스무디",
  "spec": "ICE, 591ml",
  "totalG": 66,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "블루베리요거트스무디",
  "spec": "ICE, 591ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "망고에이드",
  "spec": "ICE, 591ml",
  "totalG": 43,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "자몽에이드",
  "spec": "ICE, 591ml",
  "totalG": 49,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 }
];
const ROWS_3: ReportRow[] = [
 {
  "brand": "compose",
  "name": "레몬에이드",
  "spec": "ICE, 591ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "유자에이드",
  "spec": "ICE, 591ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "블루레몬에이드",
  "spec": "ICE, 591ml",
  "totalG": 51,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "청포도에이드",
  "spec": "ICE, 591ml",
  "totalG": 52,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "페퍼민트",
  "spec": "591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "캐모마일",
  "spec": "591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "히비스커스",
  "spec": "591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "얼그레이",
  "spec": "591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "블랙퍼스트",
  "spec": "591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아이스티",
  "spec": "HOT, 591ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아이스티",
  "spec": "ICE, 591ml",
  "totalG": 45,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 아이스티",
  "spec": "ICE, 946ml",
  "totalG": 67,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인 아이스티",
  "spec": "ICE, 591ml",
  "totalG": 24,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "제로슈가 제로칼로리 아이스티",
  "spec": "ICE, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "디카페인 제로슈가 제로칼로리 아이스티",
  "spec": "ICE, 591ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 디카페인 아이스티",
  "spec": "ICE, 946ml",
  "totalG": 36,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 제로슈가 제로칼로리 아이스티",
  "spec": "ICE, 946ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 디카페인 제로슈가 제로칼로리 아이스티",
  "spec": "ICE, 946ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 아망추",
  "spec": "ICE, 946ml",
  "totalG": 81,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "자몽허니블랙티",
  "spec": "HOT, 591ml",
  "totalG": 63,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "자몽허니블랙티",
  "spec": "ICE, 591ml",
  "totalG": 56,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "허니유자티",
  "spec": "591ml",
  "totalG": 49,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "허니자몽티",
  "spec": "591ml",
  "totalG": 60,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "허니레몬티",
  "spec": "591ml",
  "totalG": 55,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "매실차",
  "spec": "591ml",
  "totalG": 44,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "쌍화차",
  "spec": "591ml",
  "totalG": 54,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "청귤생강차",
  "spec": "591ml",
  "totalG": 46,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "리얼초코자바칩프라페",
  "spec": "591ml",
  "totalG": 71,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "쿠키초코프라페",
  "spec": "591ml",
  "totalG": 59,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "모카자바칩프라페",
  "spec": "591ml",
  "totalG": 68,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "그린티프라페",
  "spec": "591ml",
  "totalG": 89,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "플레인 밀크쉐이크",
  "spec": "591ml",
  "totalG": 53,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "팥절미 밀크쉐이크",
  "spec": "591ml",
  "totalG": 96,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "쿠키 밀크쉐이크",
  "spec": "591ml",
  "totalG": 66,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "캔디소다 밀크쉐이크",
  "spec": "591ml",
  "totalG": 69,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "커피 밀크쉐이크",
  "spec": "591ml",
  "totalG": 56,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아이스크림 카페라떼",
  "spec": "414ml",
  "totalG": 22,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "솔티드 카라멜 아이스크림 라떼",
  "spec": "414ml",
  "totalG": 33,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아이스크림 자바칩",
  "spec": "414ml",
  "totalG": 59,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아이스크림 쿠키앤초코",
  "spec": "414ml",
  "totalG": 54,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아이스크림 모카",
  "spec": "414ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "아이스크림 초코딸기",
  "spec": "414ml",
  "totalG": 59,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "바닐라 크림 라떼",
  "spec": "414ml",
  "totalG": 38,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "너티 크림 라떼",
  "spec": "414ml",
  "totalG": 23,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "논산에서 온 수박주스",
  "spec": "591ml",
  "totalG": 52,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "솔티드 콜리치",
  "spec": "591ml",
  "totalG": 40,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "빅포즈 솔티드 콜리치",
  "spec": "946ml",
  "totalG": 73,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "구미식 사이다 수박화채",
  "spec": "591ml",
  "totalG": 79,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "구미식 딸기우유 수박화채",
  "spec": "591ml",
  "totalG": 93,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "비스코프 라떼",
  "spec": "HOT, 591ml",
  "totalG": 66,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "비스코프 라떼",
  "spec": "ICE, 591ml",
  "totalG": 62,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딸기 자스민 밀크 티브리즈",
  "spec": "HOT, 591ml",
  "totalG": 34,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딸기 자스민 밀크 티브리즈",
  "spec": "ICE, 591ml",
  "totalG": 33,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "요거폼 포도자스민 티브리즈",
  "spec": "591ml",
  "totalG": 50,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딥라떼",
  "spec": "414ml",
  "totalG": 30,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딥라떼",
  "spec": "HOT, 591ml",
  "totalG": 36,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "딥라떼",
  "spec": "ICE, 591ml",
  "totalG": 36,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "치즈 딥라떼",
  "spec": "414ml",
  "totalG": 32,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "치즈 딥라떼",
  "spec": "HOT, 591ml",
  "totalG": 49,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "치즈 딥라떼",
  "spec": "ICE, 591ml",
  "totalG": 49,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "슈 클라우드 라떼",
  "spec": "414ml",
  "totalG": 27,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "슈 클라우드 라떼",
  "spec": "HOT, 591ml",
  "totalG": 40,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "슈 클라우드 라떼",
  "spec": "ICE, 591ml",
  "totalG": 40,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "커피 클라우드 라떼",
  "spec": "414ml",
  "totalG": 22,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "커피 클라우드 라떼",
  "spec": "HOT, 591ml",
  "totalG": 36,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "커피 클라우드 라떼",
  "spec": "ICE, 591ml",
  "totalG": 36,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "compose",
  "name": "청귤캐모마일티",
  "spec": "591ml",
  "totalG": 13,
  "grade": "official",
  "sourceUrl": "https://composecoffee.com/notice/112590",
  "note": "공식 공지 PDF 일부 전사(정수 표기)"
 },
 {
  "brand": "banapresso",
  "name": "카페라떼",
  "spec": "HOT, 500ml",
  "totalG": 13.5,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu?m=9",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "카페라떼",
  "spec": "ICE, 591ml",
  "totalG": 8.55,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu?m=9",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "아그작라떼",
  "spec": "ICE, 591ml",
  "totalG": 35.92,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "바닐라빈라떼",
  "spec": "ICE, 591ml",
  "totalG": 21.92,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "아메리카노",
  "spec": "ICE, 650ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "시그니처아메리카노",
  "spec": "ICE, 650ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "오렌지아메리카노",
  "spec": "ICE, 650ml",
  "totalG": 29.67,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "아샷추",
  "spec": "ICE, 650ml",
  "totalG": 47.47,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "바나리카노",
  "spec": "ICE, 940ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "크리미라떼",
  "spec": "ICE, 591ml",
  "totalG": 16.49,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "빅바나 카페라떼",
  "spec": "ICE, 940ml",
  "totalG": 18,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "바닐라빈크리미라떼",
  "spec": "ICE, 591ml",
  "totalG": 25.42,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "빅바나 크리미라떼",
  "spec": "ICE, 940ml",
  "totalG": 34.8,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "아이스크림라떼",
  "spec": "ICE, 591ml",
  "totalG": 13.3,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "코코넛연유라떼",
  "spec": "ICE, 591ml",
  "totalG": 32.45,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "제로슈가 아샷추",
  "spec": "ICE, 650ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "저당 크리미라떼",
  "spec": "ICE, 591ml",
  "totalG": 8.16,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "스위티소금라떼",
  "spec": "ICE, 591ml",
  "totalG": 36.05,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "연유라떼",
  "spec": "ICE, 591ml",
  "totalG": 32.75,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "바닐라빈크림아메리카노",
  "spec": "ICE, 650ml",
  "totalG": 9.91,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "강남다방커피",
  "spec": "ICE, 650ml",
  "totalG": 30.54,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "밀크카라멜마키아또",
  "spec": "ICE, 650ml",
  "totalG": 45.35,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "바닐라빈크리미더블샷",
  "spec": "ICE, 295ml",
  "totalG": 20.38,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "빅바나 아샷추",
  "spec": "ICE, 940ml",
  "totalG": 85.44,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "빅바나 강남다방커피",
  "spec": "ICE, 940ml",
  "totalG": 48.68,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "빅바나 저당 크리미라떼",
  "spec": "ICE, 940ml",
  "totalG": 17.17,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "빅바나 제로슈가 아샷추",
  "spec": "ICE, 940ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "카푸치노",
  "spec": "HOT, 450ml",
  "totalG": 12.09,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "banapresso",
  "name": "오렌지라떼",
  "spec": "ICE, 591ml",
  "totalG": 36.82,
  "grade": "official",
  "sourceUrl": "https://banapresso.com/menu",
  "note": "공식 메뉴 상세 일부 확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "스페니쉬 연유 라떼",
  "spec": "HOT, R 355ml",
  "totalG": 30,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "스페니쉬 연유 라떼",
  "spec": "HOT, L 473ml",
  "totalG": 36,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "카라멜 마키아또",
  "spec": "HOT, R 355ml",
  "totalG": 28,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "카라멜 마키아또",
  "spec": "HOT, L 473ml",
  "totalG": 36,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "바닐라 라떼",
  "spec": "HOT, R 355ml",
  "totalG": 30,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "바닐라 라떼",
  "spec": "HOT, L 473ml",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "카페 모카",
  "spec": "HOT, R 355ml",
  "totalG": 31,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "카페 모카",
  "spec": "HOT, L 473ml",
  "totalG": 41,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "카페라떼",
  "spec": "HOT, R 355ml",
  "totalG": 11,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "카페라떼",
  "spec": "HOT, L 473ml",
  "totalG": 14,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "카푸치노",
  "spec": "HOT, R 355ml",
  "totalG": 9,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "카푸치노",
  "spec": "HOT, L 473ml",
  "totalG": 12,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "숏 라떼",
  "spec": "HOT, SHORT",
  "totalG": 7,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "아메리카노",
  "spec": "HOT, R 355ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "아메리카노",
  "spec": "HOT, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "롱블랙",
  "spec": "HOT, SHORT",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "에스프레소",
  "spec": "HOT, 싱글",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "에스프레소",
  "spec": "HOT, 더블",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "에스프레소 콘 파나",
  "spec": "HOT, 싱글",
  "totalG": 2,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "에스프레소 콘 파나",
  "spec": "HOT, 더블",
  "totalG": 3,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "1호점 신촌 커피",
  "spec": "HOT, R 355ml",
  "totalG": 30,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "1호점 신촌 커피",
  "spec": "HOT, L 473ml",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "아인슈페너",
  "spec": "HOT, R 355ml",
  "totalG": 19,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "아인슈페너",
  "spec": "HOT, L 473ml",
  "totalG": 22,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "디카페인 오트 화이트 카페",
  "spec": "HOT, R 355ml",
  "totalG": 19,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "디카페인 오트 화이트 카페",
  "spec": "HOT, L 473ml",
  "totalG": 25,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "디카페인 데이앤나잇",
  "spec": "HOT, R 355ml",
  "totalG": 7,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 HOT",
  "name": "디카페인 데이앤나잇",
  "spec": "HOT, L 473ml",
  "totalG": 7,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "스페니쉬 연유 카페라떼",
  "spec": "ICE, R 414ml",
  "totalG": 36,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "스페니쉬 연유 카페라떼",
  "spec": "ICE, L 473ml",
  "totalG": 46,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "스페니쉬 연유 카페라떼",
  "spec": "ICE, M 591ml",
  "totalG": 55,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카라멜 마키아또",
  "spec": "ICE, R 414ml",
  "totalG": 24,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카라멜 마키아또",
  "spec": "ICE, L 473ml",
  "totalG": 30,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카라멜 마키아또",
  "spec": "ICE, M 591ml",
  "totalG": 36,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "바닐라 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 23,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "바닐라 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 30,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "바닐라 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 35,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카페 모카",
  "spec": "ICE, R 414ml",
  "totalG": 27,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카페 모카",
  "spec": "ICE, L 473ml",
  "totalG": 36,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카페 모카",
  "spec": "ICE, M 591ml",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카페라떼",
  "spec": "ICE, R 414ml",
  "totalG": 7,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카페라떼",
  "spec": "ICE, L 473ml",
  "totalG": 9,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "카페라떼",
  "spec": "ICE, M 591ml",
  "totalG": 10,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "숏 라떼",
  "spec": "ICE, SHORT",
  "totalG": 6,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아메리카노",
  "spec": "ICE, R 414ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아메리카노",
  "spec": "ICE, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아메리카노",
  "spec": "ICE, M 591ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "롱블랙",
  "spec": "ICE, SHORT",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아이스크림 카페 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 13,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아이스크림 카페 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 14,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아이스크림 카페 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 19,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "1호점 신촌 커피",
  "spec": "ICE, R 414ml",
  "totalG": 28,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "1호점 신촌 커피",
  "spec": "ICE, L 473ml",
  "totalG": 32,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "1호점 신촌 커피",
  "spec": "ICE, M 591ml",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아인슈페너",
  "spec": "ICE, R 414ml",
  "totalG": 15,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아인슈페너",
  "spec": "ICE, L 473ml",
  "totalG": 22,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "아인슈페너",
  "spec": "ICE, M 591ml",
  "totalG": 24,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "디카페인 오트 화이트 카페",
  "spec": "ICE, R 414ml",
  "totalG": 16,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "디카페인 오트 화이트 카페",
  "spec": "ICE, L 473ml",
  "totalG": 20,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "디카페인 오트 화이트 카페",
  "spec": "ICE, M 591ml",
  "totalG": 24,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "디카페인 데이앤나잇",
  "spec": "ICE, R 414ml",
  "totalG": 7,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "디카페인 데이앤나잇",
  "spec": "ICE, L 473ml",
  "totalG": 10,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "디카페인 데이앤나잇",
  "spec": "ICE, M 591ml",
  "totalG": 11,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "콜드브루",
  "spec": "ICE, R 414ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "콜드브루",
  "spec": "ICE, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "콜드브루",
  "spec": "ICE, M 591ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "콜드브루 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 5,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "콜드브루 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 6,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "콜드브루 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 7,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "올-타임 콜드브루",
  "spec": "ICE, R 414ml",
  "totalG": 34,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "올-타임 콜드브루",
  "spec": "ICE, L 473ml",
  "totalG": 45,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "커피 ICE 및 콜드브루",
  "name": "올-타임 콜드브루",
  "spec": "ICE, M 591ml",
  "totalG": 51,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "얼그레이",
  "spec": "HOT, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "민트",
  "spec": "HOT, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "카모마일",
  "spec": "HOT, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "크림 카라멜",
  "spec": "HOT, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "잉글리쉬 브렉퍼스트",
  "spec": "HOT, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "제주 유기농 녹차",
  "spec": "HOT, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "허니 레몬티",
  "spec": "HOT, R 355ml",
  "totalG": 24,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "애플 민트티",
  "spec": "HOT, R 355ml",
  "totalG": 24,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "얼그레이",
  "spec": "ICE, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "민트",
  "spec": "ICE, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "카모마일",
  "spec": "ICE, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "크림 카라멜",
  "spec": "ICE, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "잉글리쉬 브렉퍼스트",
  "spec": "ICE, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "제주 유기농 녹차",
  "spec": "ICE, L 473ml",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인, 원문 '불검출'"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "허니 레몬티",
  "spec": "ICE, R 414ml",
  "totalG": 21,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "애플 민트티",
  "spec": "ICE, R 414ml",
  "totalG": 34,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "유자 레몬티",
  "spec": "HOT, R 355ml",
  "totalG": 37,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "유자 레몬티",
  "spec": "HOT, L 473ml",
  "totalG": 44,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "오렌지 자몽티",
  "spec": "HOT, R 355ml",
  "totalG": 45,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "오렌지 자몽티",
  "spec": "HOT, L 473ml",
  "totalG": 56,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "피치 블랙티",
  "spec": "HOT, R 355ml",
  "totalG": 39,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "피치 블랙티",
  "spec": "HOT, L 473ml",
  "totalG": 49,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "유자 레몬티",
  "spec": "ICE, R 414ml",
  "totalG": 43,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "유자 레몬티",
  "spec": "ICE, L 473ml",
  "totalG": 57,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "오렌지 자몽티",
  "spec": "ICE, R 414ml",
  "totalG": 53,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "오렌지 자몽티",
  "spec": "ICE, L 473ml",
  "totalG": 73,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "피치 블랙티",
  "spec": "ICE, R 414ml",
  "totalG": 31,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "피치 블랙티",
  "spec": "ICE, L 473ml",
  "totalG": 41,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "차 및 과일차",
  "name": "피치 블랙티",
  "spec": "ICE, M 591ml",
  "totalG": 45,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "로얄 밀크티",
  "spec": "HOT, R 355ml",
  "totalG": 25,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "로얄 밀크티",
  "spec": "HOT, L 473ml",
  "totalG": 33,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "그린티 라떼",
  "spec": "HOT, R 355ml",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "그린티 라떼",
  "spec": "HOT, L 473ml",
  "totalG": 49,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "로얄 밀크티",
  "spec": "ICE, R 414ml",
  "totalG": 23,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "로얄 밀크티",
  "spec": "ICE, L 473ml",
  "totalG": 30,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "그린티 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 26,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "그린티 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 34,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "그린티 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "버블 밀크티",
  "spec": "ICE, R 414ml",
  "totalG": 68,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "버블 밀크티",
  "spec": "ICE, L 473ml",
  "totalG": 78,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "버블 그린티 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 35,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "버블 그린티 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 44,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "오렌지 자몽 주스",
  "spec": "L",
  "totalG": 43,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "키위 바나나 주스",
  "spec": "L",
  "totalG": 66,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "소프트 아이스크림 컵",
  "spec": "ONE SIZE",
  "totalG": 19,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "소프트 아이스크림 콘",
  "spec": "ONE SIZE",
  "totalG": 19,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "티 라떼·주스·아이스크림",
  "name": "바닐라 아포가토",
  "spec": "ONE SIZE",
  "totalG": 26,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "스트로베리 피치 프라페",
  "spec": "ICE, R 414ml",
  "totalG": 66,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "스트로베리 피치 프라페",
  "spec": "ICE, L 473ml",
  "totalG": 75,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "스트로베리 초콜릿 프라페",
  "spec": "ICE, R 414ml",
  "totalG": 62,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "스트로베리 초콜릿 프라페",
  "spec": "ICE, L 473ml",
  "totalG": 80,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "스트로베리 초콜릿 프라페",
  "spec": "ICE, M 591ml",
  "totalG": 93,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "망고 프라페",
  "spec": "ICE, R 414ml",
  "totalG": 86,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "망고 프라페",
  "spec": "ICE, L 473ml",
  "totalG": 110,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "망고 프라페",
  "spec": "ICE, M 591ml",
  "totalG": 122,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "요거트 프라페",
  "spec": "ICE, R 414ml",
  "totalG": 46,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "요거트 프라페",
  "spec": "ICE, L 473ml",
  "totalG": 60,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "요거트 프라페",
  "spec": "ICE, M 591ml",
  "totalG": 73,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "로얄 밀크티 쉐이크",
  "spec": "ICE, R 414ml",
  "totalG": 51,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "로얄 밀크티 쉐이크",
  "spec": "ICE, L 473ml",
  "totalG": 67,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "바닐라 밀크 쉐이크",
  "spec": "ICE, R 414ml",
  "totalG": 21,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "초코 밀크 쉐이크",
  "spec": "ICE, R 414ml",
  "totalG": 33,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "민트 초코 프라페",
  "spec": "ICE, R 414ml",
  "totalG": 36,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "민트 초코 프라페",
  "spec": "ICE, L 473ml",
  "totalG": 47,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "민트 초코 프라페",
  "spec": "ICE, M 591ml",
  "totalG": 53,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "오틀리 모카 프라페",
  "spec": "ICE, R 414ml",
  "totalG": 54,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "오틀리 모카 프라페",
  "spec": "ICE, L 473ml",
  "totalG": 72,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "오틀리 모카 프라페",
  "spec": "ICE, M 591ml",
  "totalG": 86,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "오렌지 에이드",
  "spec": "ICE, L 473ml",
  "totalG": 30,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "오렌지 에이드",
  "spec": "ICE, M 591ml",
  "totalG": 34,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "자몽 에이드",
  "spec": "ICE, L 473ml",
  "totalG": 34,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "자몽 에이드",
  "spec": "ICE, M 591ml",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "복숭아 에이드",
  "spec": "ICE, R 414ml",
  "totalG": 41,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "복숭아 에이드",
  "spec": "ICE, L 473ml",
  "totalG": 47,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "샤인머스캣 청포도 에이드",
  "spec": "ICE, R 414ml",
  "totalG": 43,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "샤인머스캣 청포도 에이드",
  "spec": "ICE, L 473ml",
  "totalG": 49,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "허니 레몬 에이드",
  "spec": "ICE, R 414ml",
  "totalG": 44,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "허니 레몬 에이드",
  "spec": "ICE, L 473ml",
  "totalG": 48,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "초콜릿 라떼",
  "spec": "HOT, R 355ml",
  "totalG": 42,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "초콜릿 라떼",
  "spec": "HOT, L 473ml",
  "totalG": 54,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "플레인 요거트 드링크",
  "spec": "ICE, R 414ml",
  "totalG": 17,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "플레인 요거트 드링크",
  "spec": "ICE, L 473ml",
  "totalG": 23,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "플레인 요거트 드링크",
  "spec": "ICE, M 591ml",
  "totalG": 27,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "블루베리 요거트 드링크",
  "spec": "ICE, R 414ml",
  "totalG": 51,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "블루베리 요거트 드링크",
  "spec": "ICE, L 473ml",
  "totalG": 69,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "블루베리 요거트 드링크",
  "spec": "ICE, M 591ml",
  "totalG": 78,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "초콜릿 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 39,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "초콜릿 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 53,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "초콜릿 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 59,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "달고나 라떼",
  "spec": "HOT, R 355ml",
  "totalG": 41,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "달고나 라떼",
  "spec": "HOT, L 473ml",
  "totalG": 54,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "쑥 라떼",
  "spec": "HOT, R 355ml",
  "totalG": 30,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "쑥 라떼",
  "spec": "HOT, L 473ml",
  "totalG": 37,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "고구마 라떼",
  "spec": "HOT, R 355ml",
  "totalG": 19,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "고구마 라떼",
  "spec": "HOT, L 473ml",
  "totalG": 25,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "20곡 오틀리 라떼",
  "spec": "HOT, R 355ml",
  "totalG": 26,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "20곡 오틀리 라떼",
  "spec": "HOT, L 473ml",
  "totalG": 35,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "달고나 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 39,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "달고나 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 50,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "달고나 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 56,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "쑥 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 34,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "쑥 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 44,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "쑥 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 50,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "고구마 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 25,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "고구마 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 31,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "20곡 오틀리 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 23,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "20곡 오틀리 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 26,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "아이스 블렌디드·에이드·기타",
  "name": "20곡 오틀리 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 32,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "윈터 페이보릿 뱅쇼",
  "spec": "HOT, R 355ml",
  "totalG": 45,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "윈터 페이보릿 뱅쇼",
  "spec": "HOT, L 473ml",
  "totalG": 60,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "윈터 페이보릿 뱅쇼",
  "spec": "ICE, R 414ml",
  "totalG": 45,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "윈터 페이보릿 뱅쇼",
  "spec": "ICE, L 473ml",
  "totalG": 61,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "윈터 페이보릿 뱅쇼",
  "spec": "ICE, M 591ml",
  "totalG": 70,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "윈터 페이보릿 하이볼",
  "spec": "L",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "윈터 페이보릿 하이볼",
  "spec": "M",
  "totalG": 44,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "카페 에그노그",
  "spec": "HOT, R 355ml",
  "totalG": 25,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "카페 에그노그",
  "spec": "HOT, L 473ml",
  "totalG": 33,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "카페 에그노그",
  "spec": "ICE, R 414ml",
  "totalG": 23,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "카페 에그노그",
  "spec": "ICE, L 473ml",
  "totalG": 26,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "카페 에그노그",
  "spec": "ICE, M 591ml",
  "totalG": 32,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "자스민 시트러스 티",
  "spec": "HOT, R 355ml",
  "totalG": 41,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "자스민 시트러스 티",
  "spec": "HOT, L 473ml",
  "totalG": 54,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "자스민 시트러스 티",
  "spec": "ICE, R 414ml",
  "totalG": 57,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "자스민 시트러스 티",
  "spec": "ICE, L 473ml",
  "totalG": 74,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "자스민 시트러스 티",
  "spec": "ICE, M 591ml",
  "totalG": 82,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "딸기 퐁당 라떼",
  "spec": "R",
  "totalG": 31,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "딸기 퐁당 라떼",
  "spec": "L",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "딸기 퐁당 라떼",
  "spec": "M",
  "totalG": 45,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "생딸기 듬뿍 주스",
  "spec": "R",
  "totalG": 36,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "생딸기 듬뿍 주스",
  "spec": "L",
  "totalG": 46,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "생딸기 듬뿍 주스",
  "spec": "M",
  "totalG": 52,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "스트로베리 가든 프라페",
  "spec": "ICE, R 414ml",
  "totalG": 81,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 }
];
const ROWS_4: ReportRow[] = [
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "스트로베리 가든 프라페",
  "spec": "ICE, L 473ml",
  "totalG": 106,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "스트로베리 가든 프라페",
  "spec": "ICE, M 591ml",
  "totalG": 117,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "스트로베리 가든 밀크티",
  "spec": "R",
  "totalG": 43,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "스트로베리 가든 밀크티",
  "spec": "L",
  "totalG": 54,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "스트로베리 가든 밀크티",
  "spec": "M",
  "totalG": 62,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "디카페인 콜드브루",
  "spec": "R",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "디카페인 콜드브루",
  "spec": "L",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "디카페인 콜드브루",
  "spec": "M",
  "totalG": 0,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "디카페인 콜드브루 라떼",
  "spec": "R",
  "totalG": 6,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "디카페인 콜드브루 라떼",
  "spec": "L",
  "totalG": 7,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "디카페인 콜드브루 라떼",
  "spec": "M",
  "totalG": 9,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "딥 초콜릿 라떼",
  "spec": "R",
  "totalG": 49,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "딥 초콜릿 라떼",
  "spec": "L",
  "totalG": 63,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "딥 초콜릿 라떼",
  "spec": "M",
  "totalG": 71,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "티라미수 라떼",
  "spec": "R",
  "totalG": 40,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "티라미수 라떼",
  "spec": "L",
  "totalG": 53,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "티라미수 라떼",
  "spec": "ICE, R 414ml",
  "totalG": 33,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "티라미수 라떼",
  "spec": "ICE, L 473ml",
  "totalG": 43,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "티라미수 라떼",
  "spec": "ICE, M 591ml",
  "totalG": 47,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "복자 요거트 프라페",
  "spec": "ICE, R 414ml",
  "totalG": 72,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "복자 요거트 프라페",
  "spec": "ICE, L 473ml",
  "totalG": 91,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "복자 요거트 프라페",
  "spec": "ICE, M 591ml",
  "totalG": 102,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "카모마일 블러썸",
  "spec": "L",
  "totalG": 39,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "카모마일 블러썸",
  "spec": "M",
  "totalG": 43,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "twosome",
  "category": "시즌 메뉴",
  "name": "체리 블러썸 아이스크림",
  "spec": "L",
  "totalG": 52,
  "grade": "thirdparty",
  "note": "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인"
 },
 {
  "brand": "tenbillion",
  "category": "버블티",
  "name": "흑당 버블티",
  "spec": "ICE, 473ml",
  "totalG": 31.96,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "버블티",
  "name": "꿀 말차 버블티",
  "spec": "ICE, 473ml",
  "totalG": 33,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "버블티",
  "name": "딸기 홍차 버블티",
  "spec": "ICE, 473ml",
  "totalG": 30.4,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "찐 우유",
  "name": "찐 멜론 우유",
  "spec": "ICE, 473ml",
  "totalG": 31.33,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "찐 우유",
  "name": "찐 딸기 우유",
  "spec": "ICE, 473ml",
  "totalG": 35.91,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "찐 우유",
  "name": "찐 망고 우유",
  "spec": "ICE, 473ml",
  "totalG": 41.3,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "찐 우유",
  "name": "찐 블루베리 우유",
  "spec": "ICE, 473ml",
  "totalG": 36.6,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "찐 우유",
  "name": "찐 체리 우유",
  "spec": "ICE, 473ml",
  "totalG": 41.96,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "주스",
  "name": "딸기주스",
  "spec": "ICE, 473ml",
  "totalG": 35.88,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "주스",
  "name": "망고주스",
  "spec": "ICE, 473ml",
  "totalG": 28.12,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "주스",
  "name": "보성 키위주스",
  "spec": "ICE, 473ml",
  "totalG": 41.86,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "주스",
  "name": "수박주스(착즙)",
  "spec": "ICE, 473ml",
  "totalG": 22.1,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "주스",
  "name": "파인사과주스(착즙)",
  "spec": "ICE, 473ml",
  "totalG": 37.14,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "레몬에이드",
  "spec": "ICE, 473ml",
  "totalG": 38.92,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "제로 레몬에이드",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠, 공식 표에서 대체당(알룰로스·에리스리톨)이 든 음료로 표시"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "블루레몬에이드",
  "spec": "ICE, 473ml",
  "totalG": 46.15,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "자몽에이드",
  "spec": "ICE, 473ml",
  "totalG": 45.29,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "체리에이드",
  "spec": "ICE, 473ml",
  "totalG": 37.38,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "청포도에이드",
  "spec": "ICE, 473ml",
  "totalG": 19.23,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "자두에이드",
  "spec": "ICE, 473ml",
  "totalG": 38.34,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "더블베리에이드",
  "spec": "ICE, 473ml",
  "totalG": 37.01,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "체리콕",
  "spec": "ICE, 473ml",
  "totalG": 38.68,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "에이드",
  "name": "제로 백억 슈퍼드링크",
  "spec": "ICE, 473ml",
  "totalG": 0.31,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 공식 표에서 대체당(알룰로스·에리스리톨)이 든 음료로 표시"
 },
 {
  "brand": "tenbillion",
  "category": "밀크 쉐이크",
  "name": "바닐라 밀크쉐이크",
  "spec": "ICE, 473ml",
  "totalG": 65.96,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "밀크 쉐이크",
  "name": "더블 치즈 밀크쉐이크",
  "spec": "ICE, 473ml",
  "totalG": 47.73,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "밀크 쉐이크",
  "name": "쿠앤크 밀크쉐이크",
  "spec": "ICE, 473ml",
  "totalG": 75.36,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "백억커피스무디",
  "spec": "ICE, 473ml",
  "totalG": 53.26,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "초코스무디",
  "spec": "ICE, 473ml",
  "totalG": 57.5,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "민트초코스무디",
  "spec": "ICE, 473ml",
  "totalG": 56.06,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "말차스무디",
  "spec": "ICE, 473ml",
  "totalG": 63.53,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "미숫가루스무디",
  "spec": "ICE, 473ml",
  "totalG": 39.32,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "배스무디",
  "spec": "ICE, 473ml",
  "totalG": 55.91,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "자두스무디",
  "spec": "ICE, 473ml",
  "totalG": 66.87,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "보성 키위스무디",
  "spec": "ICE, 473ml",
  "totalG": 50.61,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "딸기스무디",
  "spec": "ICE, 473ml",
  "totalG": 52.62,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "망고스무디",
  "spec": "ICE, 473ml",
  "totalG": 60.95,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "딸기망고스무디",
  "spec": "ICE, 473ml",
  "totalG": 54.96,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "플레인요거트스무디",
  "spec": "ICE, 473ml",
  "totalG": 60.27,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "딸기요거트스무디",
  "spec": "ICE, 473ml",
  "totalG": 54.63,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "망고요거트스무디",
  "spec": "ICE, 473ml",
  "totalG": 61.23,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스무디",
  "name": "블루베리요거트스무디",
  "spec": "ICE, 473ml",
  "totalG": 66.16,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "퓨어티",
  "name": "페퍼민트",
  "spec": "HOT, 380ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "퓨어티",
  "name": "페퍼민트",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "퓨어티",
  "name": "얼그레이",
  "spec": "HOT, 380ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "퓨어티",
  "name": "얼그레이",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "퓨어티",
  "name": "캐모마일",
  "spec": "HOT, 380ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "퓨어티",
  "name": "캐모마일",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "퓨어티",
  "name": "히비스커스",
  "spec": "HOT, 380ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "퓨어티",
  "name": "히비스커스",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "복숭아아이스티",
  "spec": "ICE, 473ml",
  "totalG": 44.4,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "제로복숭아아이스티",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠, 공식 표에서 대체당(알룰로스·에리스리톨)이 든 음료로 표시"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "레몬차",
  "spec": "HOT, 380ml",
  "totalG": 62.25,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "레몬차",
  "spec": "ICE, 473ml",
  "totalG": 41.03,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "자몽차",
  "spec": "HOT, 380ml",
  "totalG": 54.55,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "자몽차",
  "spec": "ICE, 473ml",
  "totalG": 37.07,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "오미자차",
  "spec": "HOT, 380ml",
  "totalG": 75.63,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "오미자차",
  "spec": "ICE, 473ml",
  "totalG": 53.13,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "전통식혜",
  "spec": "ICE, 473ml",
  "totalG": 47.64,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "매실차",
  "spec": "HOT, 380ml",
  "totalG": 67.85,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "매실차",
  "spec": "ICE, 473ml",
  "totalG": 49.31,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "유자차",
  "spec": "HOT, 380ml",
  "totalG": 62.09,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "유자차",
  "spec": "ICE, 473ml",
  "totalG": 40.64,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "자몽허니블랙티",
  "spec": "HOT, 380ml",
  "totalG": 50.01,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "자몽허니블랙티",
  "spec": "ICE, 473ml",
  "totalG": 37.2,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "스윗티",
  "name": "아샷추",
  "spec": "ICE, 473ml",
  "totalG": 36.09,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "아메리카노",
  "spec": "HOT, 380ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "에어로카노",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "꿀 아메리카노",
  "spec": "HOT, 380ml",
  "totalG": 30.8,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "꿀 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 23.72,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "바닐라 아메리카노",
  "spec": "HOT, 380ml",
  "totalG": 23.38,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "바닐라 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 14.9,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "헤이즐넛 아메리카노",
  "spec": "HOT, 380ml",
  "totalG": 23.31,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "헤이즐넛 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 13.83,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "버터리치크림라떼",
  "spec": "ICE, 473ml",
  "totalG": 36.8,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "백억 리치 라떼",
  "spec": "HOT, 380ml",
  "totalG": 17.08,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "백억 리치 라떼",
  "spec": "ICE, 473ml",
  "totalG": 10.85,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "카페라떼",
  "spec": "HOT, 380ml",
  "totalG": 13.1,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "카페라떼",
  "spec": "ICE, 473ml",
  "totalG": 6.35,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "오트밀크 라떼",
  "spec": "HOT, 380ml",
  "totalG": 2.96,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "오트밀크 라떼",
  "spec": "ICE, 473ml",
  "totalG": 2.11,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "코코넛밀크라떼",
  "spec": "HOT, 380ml",
  "totalG": 15.86,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "코코넛밀크라떼",
  "spec": "ICE, 473ml",
  "totalG": 9.71,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "꿀 카페라떼",
  "spec": "HOT, 380ml",
  "totalG": 37.1,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "꿀 카페라떼",
  "spec": "ICE, 473ml",
  "totalG": 27.13,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "바닐라라떼",
  "spec": "HOT, 380ml",
  "totalG": 39.48,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "바닐라라떼",
  "spec": "ICE, 473ml",
  "totalG": 25.38,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "라이트 바닐라라떼",
  "spec": "HOT, 380ml",
  "totalG": 8.73,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 공식 표에서 대체당(알룰로스·에리스리톨)이 든 음료로 표시"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "라이트 바닐라라떼",
  "spec": "ICE, 473ml",
  "totalG": 4.69,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 공식 표에서 대체당(알룰로스·에리스리톨)이 든 음료로 표시"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "카페모카",
  "spec": "HOT, 380ml",
  "totalG": 45.09,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "카페모카",
  "spec": "ICE, 473ml",
  "totalG": 33.98,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "카라멜마키아또",
  "spec": "HOT, 380ml",
  "totalG": 57.63,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "카라멜마키아또",
  "spec": "ICE, 473ml",
  "totalG": 31.73,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "연유라떼",
  "spec": "HOT, 380ml",
  "totalG": 36.86,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "연유라떼",
  "spec": "ICE, 473ml",
  "totalG": 26.09,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "백억커피",
  "spec": "HOT, 380ml",
  "totalG": 40.61,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "커피",
  "name": "백억커피",
  "spec": "ICE, 473ml",
  "totalG": 22.24,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 아메리카노",
  "spec": "HOT, 380ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 꿀 아메리카노",
  "spec": "HOT, 380ml",
  "totalG": 32.34,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 꿀 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 22.01,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 바닐라 아메리카노",
  "spec": "HOT, 380ml",
  "totalG": 29.17,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 바닐라 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 16.37,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 헤이즐넛 아메리카노",
  "spec": "HOT, 380ml",
  "totalG": 25.79,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 헤이즐넛 아메리카노",
  "spec": "ICE, 473ml",
  "totalG": 15.49,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 버터리치크림라떼",
  "spec": "ICE, 473ml",
  "totalG": 35.78,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 백억 리치 라떼",
  "spec": "HOT, 380ml",
  "totalG": 18.51,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 백억 리치 라떼",
  "spec": "ICE, 473ml",
  "totalG": 13.34,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 카페라떼",
  "spec": "HOT, 380ml",
  "totalG": 12.43,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 카페라떼",
  "spec": "ICE, 473ml",
  "totalG": 6.93,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 오트밀크 라떼",
  "spec": "HOT, 380ml",
  "totalG": 2.84,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 오트밀크 라떼",
  "spec": "ICE, 473ml",
  "totalG": 1.34,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 코코넛밀크라떼",
  "spec": "HOT, 380ml",
  "totalG": 14.87,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 코코넛밀크라떼",
  "spec": "ICE, 473ml",
  "totalG": 8.68,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 꿀 카페라떼",
  "spec": "HOT, 380ml",
  "totalG": 38.3,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 꿀 카페라떼",
  "spec": "ICE, 473ml",
  "totalG": 28.44,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 바닐라라떼",
  "spec": "HOT, 380ml",
  "totalG": 37.66,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 바닐라라떼",
  "spec": "ICE, 473ml",
  "totalG": 27.4,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 카페모카",
  "spec": "HOT, 380ml",
  "totalG": 13.77,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 원문 값이 일반 카페모카(45.09g)보다 크게 낮아 원본 재확인 필요"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 카페모카",
  "spec": "ICE, 473ml",
  "totalG": 31.97,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 카라멜마키아또",
  "spec": "HOT, 380ml",
  "totalG": 57.73,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 카라멜마키아또",
  "spec": "ICE, 473ml",
  "totalG": 40.32,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 연유라떼",
  "spec": "HOT, 380ml",
  "totalG": 43.36,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "디카페인 커피",
  "name": "디카페인 연유라떼",
  "spec": "ICE, 473ml",
  "totalG": 29.52,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "콜드브루",
  "name": "콜드브루",
  "spec": "ICE, 473ml",
  "totalG": 0,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준), 표의 당류 칸이 '-'(수치 없음)라 0으로 둠"
 },
 {
  "brand": "tenbillion",
  "category": "콜드브루",
  "name": "콜드브루 라떼",
  "spec": "ICE, 473ml",
  "totalG": 4.31,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "콜드브루",
  "name": "리치 콜드브루라떼",
  "spec": "ICE, 473ml",
  "totalG": 8.76,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "콜드브루",
  "name": "오트 콜드브루라떼",
  "spec": "ICE, 473ml",
  "totalG": 1.36,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "콜드브루",
  "name": "연유 콜드브루라떼",
  "spec": "ICE, 473ml",
  "totalG": 15.07,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "콜드브루",
  "name": "바닐라 콜드브루라떼",
  "spec": "ICE, 473ml",
  "totalG": 17.65,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "고구마라떼",
  "spec": "HOT, 380ml",
  "totalG": 42.19,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "고구마라떼",
  "spec": "ICE, 473ml",
  "totalG": 24.26,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "미숫가루라떼",
  "spec": "HOT, 380ml",
  "totalG": 35.7,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "미숫가루라떼",
  "spec": "ICE, 473ml",
  "totalG": 22.86,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "토피넛라떼",
  "spec": "ICE, 473ml",
  "totalG": 28.73,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "초코라떼",
  "spec": "HOT, 380ml",
  "totalG": 50.41,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "초코라떼",
  "spec": "ICE, 473ml",
  "totalG": 31.24,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "초코 리치 라떼",
  "spec": "HOT, 380ml",
  "totalG": 54.44,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "초코 리치 라떼",
  "spec": "ICE, 473ml",
  "totalG": 35.12,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "민트초코라떼",
  "spec": "HOT, 380ml",
  "totalG": 45.91,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "민트초코라떼",
  "spec": "ICE, 473ml",
  "totalG": 29.63,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "말차라떼",
  "spec": "HOT, 380ml",
  "totalG": 59.71,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "말차라떼",
  "spec": "ICE, 473ml",
  "totalG": 36.93,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "말차 리치 라떼",
  "spec": "HOT, 380ml",
  "totalG": 68.81,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "말차 리치 라떼",
  "spec": "ICE, 473ml",
  "totalG": 43.04,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "보성홍차밀크티",
  "spec": "HOT, 380ml",
  "totalG": 39.38,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "라떼",
  "name": "보성홍차밀크티",
  "spec": "ICE, 473ml",
  "totalG": 25.87,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "시즌 음료",
  "name": "선셋 코스모폴리탄",
  "spec": "ICE, 473ml",
  "totalG": 36.65,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "시즌 음료",
  "name": "트로피컬 피나콜라다",
  "spec": "ICE, 473ml",
  "totalG": 39.32,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "시즌 음료",
  "name": "대추 쌍화차",
  "spec": "HOT, 380ml",
  "totalG": 41.58,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "시즌 음료",
  "name": "대추 쌍화차",
  "spec": "ICE, 473ml",
  "totalG": 27.68,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "시즌 음료",
  "name": "오트 율무 라떼",
  "spec": "HOT, 380ml",
  "totalG": 28.55,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "시즌 음료",
  "name": "오트 율무 라떼",
  "spec": "ICE, 473ml",
  "totalG": 17.62,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "시즌 음료",
  "name": "꿀 유자 캐모마일티",
  "spec": "HOT, 380ml",
  "totalG": 49.57,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 },
 {
  "brand": "tenbillion",
  "category": "시즌 음료",
  "name": "꿀 유자 캐모마일티",
  "spec": "ICE, 473ml",
  "totalG": 40.55,
  "grade": "official",
  "sourceUrl": "https://10billioncoffee.co.kr/community/notice/14",
  "note": "공식 영양성분표 이미지 전사(2026년 10월 기준)"
 }
];
export const REPORT_ROWS: ReportRow[] = [...ROWS_0, ...ROWS_1, ...ROWS_2, ...ROWS_3, ...ROWS_4];
