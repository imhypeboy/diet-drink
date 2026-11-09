// 자동 생성: docs/research/cafe-sugar-report.md 표를 그대로 옮긴 값.
// ⚠️ 브랜드 공식 자료로 확인되지 않은 조사 보고서 수치입니다 (verified: false).
export interface ReportRow { category: string; name: string; spec: string; kcal: number; totalG: number; addedG: number; pct: number; source: string }
export interface ReportBrand { id: string; name: string; volume: string; rows: ReportRow[] }
export const REPORT_BRANDS: ReportBrand[] = [
 {
  "id": "mega",
  "name": "메가MGC커피",
  "volume": "20oz (약 591~600ml) 대용량 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "아메리카노",
    "spec": "ICE",
    "kcal": 12.2,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 145.1,
    "totalG": 9.2,
    "addedG": 0,
    "pct": 0,
    "source": "우유 천연 유당"
   },
   {
    "category": "라떼",
    "name": "바닐라라떼",
    "spec": "ICE",
    "kcal": 244.2,
    "totalG": 20.3,
    "addedG": 11.1,
    "pct": 22.2,
    "source": "바닐라 파우더/시럽"
   },
   {
    "category": "라떼",
    "name": "연유라떼 (퐁당큐브라떼)",
    "spec": "ICE",
    "kcal": 304.4,
    "totalG": 15,
    "addedG": 5.8,
    "pct": 11.6,
    "source": "연유 베이스"
   },
   {
    "category": "커피",
    "name": "꿀아메리카노",
    "spec": "ICE",
    "kcal": 162.2,
    "totalG": 30.6,
    "addedG": 30.6,
    "pct": 61.2,
    "source": "사양벌꿀 시럽"
   },
   {
    "category": "커피",
    "name": "카페모카",
    "spec": "ICE",
    "kcal": 305.4,
    "totalG": 36.3,
    "addedG": 27.1,
    "pct": 54.2,
    "source": "초코시럽, 휘핑크림"
   },
   {
    "category": "음료/라떼",
    "name": "딸기라떼",
    "spec": "ICE",
    "kcal": 366.4,
    "totalG": 47.3,
    "addedG": 38.1,
    "pct": 76.2,
    "source": "딸기 가당 과육청"
   },
   {
    "category": "프라페",
    "name": "딸기쿠키프라페",
    "spec": "ICE",
    "kcal": 563.8,
    "totalG": 61.8,
    "addedG": 52.6,
    "pct": 105.2,
    "source": "쿠키, 딸기청, 휘핑"
   },
   {
    "category": "프라페",
    "name": "리얼초코프라페",
    "spec": "ICE",
    "kcal": 651.1,
    "totalG": 58,
    "addedG": 48.8,
    "pct": 97.6,
    "source": "초코베이스, 초코칩"
   },
   {
    "category": "프라페",
    "name": "플레인 퐁크러쉬",
    "spec": "ICE",
    "kcal": 496,
    "totalG": 48.6,
    "addedG": 39.4,
    "pct": 78.8,
    "source": "조리퐁, 곡물 파우더"
   },
   {
    "category": "에이드/티",
    "name": "유니콘매직에이드(블루)",
    "spec": "ICE",
    "kcal": 276,
    "totalG": 48.6,
    "addedG": 48.6,
    "pct": 97.2,
    "source": "혼합 과일 시럽"
   },
   {
    "category": "에이드/티",
    "name": "체리콕",
    "spec": "ICE",
    "kcal": 324,
    "totalG": 55.6,
    "addedG": 55.6,
    "pct": 111.2,
    "source": "체리 가당 베이스, 콜라"
   },
   {
    "category": "저당/제로",
    "name": "제로 복숭아 아이스티",
    "spec": "ICE",
    "kcal": 26,
    "totalG": 0.7,
    "addedG": 0,
    "pct": 0,
    "source": "수크랄로스 대체당"
   }
  ]
 },
 {
  "id": "compose",
  "name": "컴포즈커피",
  "volume": "20oz (약 591ml) 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "아메리카노",
    "spec": "ICE",
    "kcal": 15,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 204,
    "totalG": 13.5,
    "addedG": 0,
    "pct": 0,
    "source": "우유 천연 유당"
   },
   {
    "category": "라떼",
    "name": "바닐라라떼",
    "spec": "ICE",
    "kcal": 202.3,
    "totalG": 34.3,
    "addedG": 20.8,
    "pct": 41.6,
    "source": "바닐라 시럽/파우더"
   },
   {
    "category": "라떼",
    "name": "돌체라떼",
    "spec": "ICE",
    "kcal": 313.9,
    "totalG": 41.1,
    "addedG": 27.6,
    "pct": 55.2,
    "source": "연유 베이스"
   },
   {
    "category": "음료/라떼",
    "name": "딸기라떼",
    "spec": "ICE",
    "kcal": 455.7,
    "totalG": 41.4,
    "addedG": 27.9,
    "pct": 55.8,
    "source": "가당 딸기청"
   },
   {
    "category": "쉐이크/프라페",
    "name": "카라멜팝콘밀크쉐이크",
    "spec": "ICE",
    "kcal": 608.8,
    "totalG": 57.4,
    "addedG": 43.9,
    "pct": 87.8,
    "source": "상하목장 믹스, 카라멜"
   },
   {
    "category": "쉐이크/프라페",
    "name": "쿠키초코프라페",
    "spec": "ICE",
    "kcal": 588,
    "totalG": 53.9,
    "addedG": 44.7,
    "pct": 89.4,
    "source": "쿠키, 초코시럽"
   },
   {
    "category": "쉐이크/프라페",
    "name": "그린티프라페",
    "spec": "ICE",
    "kcal": 268,
    "totalG": 47.7,
    "addedG": 38.5,
    "pct": 77,
    "source": "녹차 가당 파우더"
   },
   {
    "category": "에이드/티",
    "name": "블루레몬에이드",
    "spec": "ICE",
    "kcal": 175.6,
    "totalG": 74.2,
    "addedG": 74.2,
    "pct": 148.4,
    "source": "블루 큐라소 시럽, 설탕"
   },
   {
    "category": "에이드/티",
    "name": "자몽에이드",
    "spec": "ICE",
    "kcal": 175.6,
    "totalG": 42.2,
    "addedG": 42.2,
    "pct": 84.4,
    "source": "자몽 과육청, 시럽"
   },
   {
    "category": "에이드/티",
    "name": "허니자몽블랙티",
    "spec": "ICE",
    "kcal": 242.2,
    "totalG": 50.3,
    "addedG": 50.3,
    "pct": 100.6,
    "source": "꿀자몽청, 홍차"
   }
  ]
 },
 {
  "id": "starbucks",
  "name": "스타벅스",
  "volume": "Tall 12oz (355ml) 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "카페 아메리카노",
    "spec": "ICE",
    "kcal": 10,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페 라떼",
    "spec": "ICE",
    "kcal": 110,
    "totalG": 8,
    "addedG": 0,
    "pct": 0,
    "source": "일반 우유 유당"
   },
   {
    "category": "라떼",
    "name": "바닐라 크림 콜드 브루",
    "spec": "ICE",
    "kcal": 125,
    "totalG": 11,
    "addedG": 8,
    "pct": 16,
    "source": "바닐라 시럽, 크림"
   },
   {
    "category": "라떼",
    "name": "카라멜 마키아또",
    "spec": "ICE",
    "kcal": 190,
    "totalG": 22,
    "addedG": 14,
    "pct": 28,
    "source": "바닐라시럽, 카라멜드리즐"
   },
   {
    "category": "라떼",
    "name": "스타벅스 돌체 라떼",
    "spec": "ICE",
    "kcal": 230,
    "totalG": 35,
    "addedG": 27,
    "pct": 54,
    "source": "무지방우유 + 가당연유"
   },
   {
    "category": "더블샷",
    "name": "바닐라 스타벅스 더블샷",
    "spec": "ICE (7oz)",
    "kcal": 125,
    "totalG": 14,
    "addedG": 10,
    "pct": 20,
    "source": "하프앤하프, 바닐라시럽"
   },
   {
    "category": "프라푸치노",
    "name": "자바 칩 프라푸치노",
    "spec": "ICE",
    "kcal": 340,
    "totalG": 42,
    "addedG": 35,
    "pct": 70,
    "source": "초코모카소스, 자바칩"
   },
   {
    "category": "프라푸치노",
    "name": "제주 말차 크림 프라푸치노",
    "spec": "ICE",
    "kcal": 230,
    "totalG": 28,
    "addedG": 20,
    "pct": 40,
    "source": "말차 파우더, 바닐라시럽"
   },
   {
    "category": "블렌디드",
    "name": "딸기 딜라이트 요거트",
    "spec": "ICE",
    "kcal": 370,
    "totalG": 57,
    "addedG": 47,
    "pct": 94,
    "source": "가당 딸기 퓨레, 요거트"
   },
   {
    "category": "티바나",
    "name": "자몽 허니 블랙 티 (자허블)",
    "spec": "ICE",
    "kcal": 125,
    "totalG": 30,
    "addedG": 30,
    "pct": 60,
    "source": "허니 자몽 소스"
   },
   {
    "category": "티바나",
    "name": "유자 민트 티",
    "spec": "ICE",
    "kcal": 145,
    "totalG": 37,
    "addedG": 37,
    "pct": 74,
    "source": "고흥 유자청"
   },
   {
    "category": "피지오",
    "name": "쿨 라임 피지오",
    "spec": "ICE",
    "kcal": 105,
    "totalG": 25,
    "addedG": 25,
    "pct": 50,
    "source": "쿨라임 베이스"
   }
  ]
 },
 {
  "id": "hollys",
  "name": "할리스",
  "volume": "Regular 12oz (354ml) 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "카페 아메리카노",
    "spec": "ICE",
    "kcal": 12,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 117,
    "totalG": 8,
    "addedG": 0,
    "pct": 0,
    "source": "우유 유당"
   },
   {
    "category": "라떼",
    "name": "바닐라 딜라이트",
    "spec": "ICE",
    "kcal": 201,
    "totalG": 29,
    "addedG": 21,
    "pct": 42,
    "source": "마다가스카르 바닐라 파우더"
   },
   {
    "category": "라떼",
    "name": "저당 바닐라 딜라이트",
    "spec": "ICE",
    "kcal": 158,
    "totalG": 7,
    "addedG": 0,
    "pct": 0,
    "source": "알룰로스 대체당"
   },
   {
    "category": "라떼",
    "name": "콜드브루 딜라이트",
    "spec": "ICE",
    "kcal": 215,
    "totalG": 24,
    "addedG": 16,
    "pct": 32,
    "source": "연유 시럽"
   },
   {
    "category": "할리치노",
    "name": "딸기 치즈케익 할리치노",
    "spec": "ICE",
    "kcal": 415,
    "totalG": 59,
    "addedG": 50,
    "pct": 100,
    "source": "딸기 퓨레, 치즈케익파우더"
   },
   {
    "category": "할리치노",
    "name": "다크 초코칩 할리치노",
    "spec": "ICE",
    "kcal": 398,
    "totalG": 56,
    "addedG": 48,
    "pct": 96,
    "source": "다크 초코 파우더, 칩"
   },
   {
    "category": "할리치노",
    "name": "제주 말차 할리치노",
    "spec": "ICE",
    "kcal": 344,
    "totalG": 48,
    "addedG": 39,
    "pct": 78,
    "source": "제주 녹차 가당 베이스"
   },
   {
    "category": "스파클링/티",
    "name": "청포도 스파클링",
    "spec": "ICE",
    "kcal": 188,
    "totalG": 47,
    "addedG": 47,
    "pct": 94,
    "source": "청포도 과육청, 시럽"
   },
   {
    "category": "스파클링/티",
    "name": "복숭아 얼그레이",
    "spec": "ICE",
    "kcal": 151,
    "totalG": 36,
    "addedG": 36,
    "pct": 72,
    "source": "복숭아 과육 베이스"
   }
  ]
 },
 {
  "id": "mammoth",
  "name": "매머드커피",
  "volume": "M사이즈 20oz (약 591ml) 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "아메리카노",
    "spec": "ICE",
    "kcal": 14,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 170,
    "totalG": 11.2,
    "addedG": 0,
    "pct": 0,
    "source": "우유 유당"
   },
   {
    "category": "라떼",
    "name": "바닐라라떼",
    "spec": "ICE",
    "kcal": 362.2,
    "totalG": 35.7,
    "addedG": 24.5,
    "pct": 49,
    "source": "바닐라 파우더, 시럽"
   },
   {
    "category": "라떼",
    "name": "꿀라떼",
    "spec": "ICE",
    "kcal": 312,
    "totalG": 33.2,
    "addedG": 22,
    "pct": 44,
    "source": "사양벌꿀 시럽"
   },
   {
    "category": "시그니처",
    "name": "스노우 매머드 커피",
    "spec": "ICE",
    "kcal": 485,
    "totalG": 47.1,
    "addedG": 37.9,
    "pct": 75.8,
    "source": "달콤 크림, 연유"
   },
   {
    "category": "라떼",
    "name": "돌체콜드브루라떼",
    "spec": "ICE",
    "kcal": 288,
    "totalG": 32.5,
    "addedG": 21.3,
    "pct": 42.6,
    "source": "돌체(연유) 시럽"
   },
   {
    "category": "프라페",
    "name": "리얼 딸기 블렌디드",
    "spec": "ICE",
    "kcal": 380,
    "totalG": 54,
    "addedG": 44.8,
    "pct": 89.6,
    "source": "딸기 과육 시럽"
   },
   {
    "category": "프라페",
    "name": "자바칩 프라페",
    "spec": "ICE",
    "kcal": 560,
    "totalG": 62.4,
    "addedG": 53.2,
    "pct": 106.4,
    "source": "초코 소스, 자바칩"
   },
   {
    "category": "에이드",
    "name": "블루레몬에이드",
    "spec": "ICE",
    "kcal": 210,
    "totalG": 49.5,
    "addedG": 49.5,
    "pct": 99,
    "source": "블루 시럽, 레몬청"
   },
   {
    "category": "에이드",
    "name": "자몽에이드",
    "spec": "ICE",
    "kcal": 195,
    "totalG": 41.5,
    "addedG": 41.5,
    "pct": 83,
    "source": "자몽청"
   }
  ]
 },
 {
  "id": "paiks",
  "name": "빽다방",
  "volume": "ICED 24oz (약 600~625ml) 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "앗!메리카노",
    "spec": "ICE",
    "kcal": 13,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 198,
    "totalG": 10,
    "addedG": 0,
    "pct": 0,
    "source": "우유 유당"
   },
   {
    "category": "커피",
    "name": "원조커피",
    "spec": "ICE",
    "kcal": 394,
    "totalG": 54,
    "addedG": 44,
    "pct": 88,
    "source": "믹스커피 설탕, 연유"
   },
   {
    "category": "커피",
    "name": "원조커피 (제로슈거)",
    "spec": "ICE",
    "kcal": 170,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "에리스리톨/수크랄로스"
   },
   {
    "category": "라떼",
    "name": "달달연유라떼",
    "spec": "ICE",
    "kcal": 394,
    "totalG": 54,
    "addedG": 44,
    "pct": 88,
    "source": "고당도 가당연유"
   },
   {
    "category": "라떼",
    "name": "바닐라라떼",
    "spec": "ICE",
    "kcal": 433,
    "totalG": 38,
    "addedG": 28,
    "pct": 56,
    "source": "바닐라 파우더"
   },
   {
    "category": "빽스치노",
    "name": "원조 빽스치노 (Soft)",
    "spec": "ICE",
    "kcal": 785,
    "totalG": 87,
    "addedG": 76,
    "pct": 152,
    "source": "원조커피믹스 + 소프트아이스크림"
   },
   {
    "category": "빽스치노",
    "name": "완전딸바 빽스치노 (Soft)",
    "spec": "ICE",
    "kcal": 687,
    "totalG": 98,
    "addedG": 88,
    "pct": 176,
    "source": "딸기퓨레, 바나나, 아이스크림"
   },
   {
    "category": "빽스치노",
    "name": "쿠키크런치 빽스치노 (Soft)",
    "spec": "ICE",
    "kcal": 942,
    "totalG": 103,
    "addedG": 92,
    "pct": 184,
    "source": "쿠키, 초코시럽, 아이스크림"
   },
   {
    "category": "주스",
    "name": "완전망고주스",
    "spec": "ICE",
    "kcal": 406,
    "totalG": 95,
    "addedG": 85,
    "pct": 170,
    "source": "망고 가당 퓨레 시럽"
   },
   {
    "category": "주스",
    "name": "완전딸기주스",
    "spec": "ICE",
    "kcal": 224,
    "totalG": 43,
    "addedG": 35,
    "pct": 70,
    "source": "딸기 가당 퓨레"
   },
   {
    "category": "음료",
    "name": "체리콕콕",
    "spec": "ICE",
    "kcal": 284,
    "totalG": 69,
    "addedG": 69,
    "pct": 138,
    "source": "체리 베이스 시럽, 탄산"
   },
   {
    "category": "티",
    "name": "달콤아이스티",
    "spec": "ICE",
    "kcal": 265,
    "totalG": 64,
    "addedG": 64,
    "pct": 128,
    "source": "복숭아 가당 아이스티 파우더"
   }
  ]
 },
 {
  "id": "twosome",
  "name": "투썸플레이스",
  "volume": "Regular 14oz (약 414ml) 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "아메리카노",
    "spec": "ICE",
    "kcal": 15,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 155,
    "totalG": 9,
    "addedG": 0,
    "pct": 0,
    "source": "우유 유당"
   },
   {
    "category": "라떼",
    "name": "바닐라 카페라떼",
    "spec": "ICE",
    "kcal": 215,
    "totalG": 22,
    "addedG": 13,
    "pct": 26,
    "source": "바닐라 시럽"
   },
   {
    "category": "라떼",
    "name": "스페니쉬 연유 라떼",
    "spec": "ICE",
    "kcal": 265,
    "totalG": 31,
    "addedG": 22,
    "pct": 44,
    "source": "연유, 카라멜 토핑"
   },
   {
    "category": "라떼",
    "name": "달고나 라떼",
    "spec": "ICE",
    "kcal": 315,
    "totalG": 34,
    "addedG": 25,
    "pct": 50,
    "source": "달고나 시럽, 달고나 분태"
   },
   {
    "category": "쉐이크/프라페",
    "name": "로얄 밀크티 쉐이크",
    "spec": "ICE",
    "kcal": 480,
    "totalG": 49,
    "addedG": 39,
    "pct": 78,
    "source": "밀크티 베이스, 아이스크림"
   },
   {
    "category": "쉐이크/프라페",
    "name": "스트로베리 피치 프라페",
    "spec": "ICE",
    "kcal": 260,
    "totalG": 52,
    "addedG": 52,
    "pct": 104,
    "source": "딸기 및 복숭아 과일청"
   },
   {
    "category": "쉐이크/프라페",
    "name": "모카칩 프라페",
    "spec": "ICE",
    "kcal": 385,
    "totalG": 45,
    "addedG": 36,
    "pct": 72,
    "source": "모카 소스, 초코칩"
   },
   {
    "category": "티/에이드",
    "name": "오렌지 자몽 티",
    "spec": "ICE",
    "kcal": 165,
    "totalG": 37,
    "addedG": 37,
    "pct": 74,
    "source": "오렌지, 자몽 청"
   },
   {
    "category": "티/에이드",
    "name": "샤인머스캣 청포도 에이드",
    "spec": "ICE",
    "kcal": 195,
    "totalG": 46,
    "addedG": 46,
    "pct": 92,
    "source": "청포도 가당 베이스"
   }
  ]
 },
 {
  "id": "ediya",
  "name": "이디야커피",
  "volume": "Large 18oz (약 532ml) 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "아메리카노",
    "spec": "ICE",
    "kcal": 10,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 148,
    "totalG": 9,
    "addedG": 0,
    "pct": 0,
    "source": "우유 유당"
   },
   {
    "category": "라떼",
    "name": "바닐라 라떼",
    "spec": "ICE",
    "kcal": 218,
    "totalG": 22,
    "addedG": 13,
    "pct": 26,
    "source": "바닐라 파우더"
   },
   {
    "category": "라떼",
    "name": "토피넛 라떼",
    "spec": "ICE",
    "kcal": 295,
    "totalG": 35,
    "addedG": 25,
    "pct": 50,
    "source": "카라멜/토피넛 파우더"
   },
   {
    "category": "라떼",
    "name": "연유 카페라떼",
    "spec": "ICE",
    "kcal": 275,
    "totalG": 31,
    "addedG": 22,
    "pct": 44,
    "source": "연유 시럽"
   },
   {
    "category": "라떼",
    "name": "달고나 라떼",
    "spec": "ICE",
    "kcal": 276,
    "totalG": 41,
    "addedG": 32,
    "pct": 64,
    "source": "달고나 크런치, 설탕 시럽"
   },
   {
    "category": "플랫치노",
    "name": "꿀복숭아 플랫치노",
    "spec": "ICE",
    "kcal": 227,
    "totalG": 47,
    "addedG": 47,
    "pct": 94,
    "source": "복숭아 시럽 퓨레"
   },
   {
    "category": "플랫치노",
    "name": "민트초콜릿칩 플랫치노",
    "spec": "ICE",
    "kcal": 468,
    "totalG": 51,
    "addedG": 42,
    "pct": 84,
    "source": "민트초코 파우더, 초코칩"
   },
   {
    "category": "플랫치노",
    "name": "녹차 플랫치노",
    "spec": "ICE",
    "kcal": 350,
    "totalG": 43,
    "addedG": 34,
    "pct": 68,
    "source": "가당 녹차 파우더"
   },
   {
    "category": "에이드/티",
    "name": "복숭아 아이스티",
    "spec": "ICE",
    "kcal": 185,
    "totalG": 41,
    "addedG": 41,
    "pct": 82,
    "source": "아이스티 파우더"
   },
   {
    "category": "블렌딩티",
    "name": "자몽 네이블오렌지",
    "spec": "ICE",
    "kcal": 162,
    "totalG": 39,
    "addedG": 39,
    "pct": 78,
    "source": "자몽오렌지 과일청"
   }
  ]
 },
 {
  "id": "oozy",
  "name": "우지커피",
  "volume": "20oz (약 591ml) 기준",
  "rows": [
   {
    "category": "에스프레소",
    "name": "아메리카노",
    "spec": "ICE",
    "kcal": 12,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 158,
    "totalG": 10.5,
    "addedG": 0,
    "pct": 0,
    "source": "우유 유당"
   },
   {
    "category": "라떼",
    "name": "딥바닐라라떼",
    "spec": "ICE",
    "kcal": 285,
    "totalG": 29,
    "addedG": 18.5,
    "pct": 37,
    "source": "진한 바닐라빈 파우더"
   },
   {
    "category": "시그니처",
    "name": "율무크림 콜드브루",
    "spec": "ICE",
    "kcal": 136.7,
    "totalG": 25,
    "addedG": 23,
    "pct": 46,
    "source": "율무크림, 가당 베이스"
   },
   {
    "category": "라떼",
    "name": "큐브연유라떼",
    "spec": "ICE",
    "kcal": 315,
    "totalG": 36.5,
    "addedG": 26,
    "pct": 52,
    "source": "연유 시럽"
   },
   {
    "category": "프라페",
    "name": "쿠키크림 프라페",
    "spec": "ICE",
    "kcal": 560,
    "totalG": 58,
    "addedG": 47.5,
    "pct": 95,
    "source": "오레오 쿠키, 가당 믹스"
   },
   {
    "category": "프라페",
    "name": "돼지바 프라페",
    "spec": "ICE",
    "kcal": 610,
    "totalG": 64,
    "addedG": 53.5,
    "pct": 107,
    "source": "딸기잼, 초코크런치, 파우더"
   },
   {
    "category": "에이드/주스",
    "name": "딸기라떼",
    "spec": "ICE",
    "kcal": 236,
    "totalG": 33,
    "addedG": 23,
    "pct": 46,
    "source": "딸기청 퓨레"
   },
   {
    "category": "에이드/주스",
    "name": "청포도 에이드",
    "spec": "ICE",
    "kcal": 185,
    "totalG": 42,
    "addedG": 42,
    "pct": 84,
    "source": "청포도 농축 과육청"
   },
   {
    "category": "저당/제로",
    "name": "라이트 바닐라라떼",
    "spec": "ICE",
    "kcal": 75,
    "totalG": 3.1,
    "addedG": 0,
    "pct": 0,
    "source": "스테비아/알룰로스 대체당"
   },
   {
    "category": "저당/제로",
    "name": "제로 헤이즐넛 아메리카노",
    "spec": "ICE",
    "kcal": 10,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "제로 헤이즐넛 시럽"
   }
  ]
 },
 {
  "id": "hio",
  "name": "하이오커피",
  "volume": "16oz / 24oz 리유저블 컵 기준 (공시값 16~24oz 혼합)",
  "rows": [
   {
    "category": "에스프레소",
    "name": "아메리카노",
    "spec": "16oz",
    "kcal": 13,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "16oz",
    "kcal": 162,
    "totalG": 10,
    "addedG": 0,
    "pct": 0,
    "source": "우유 유당"
   },
   {
    "category": "시그니처",
    "name": "바다소금커피",
    "spec": "16oz",
    "kcal": 187,
    "totalG": 3,
    "addedG": 3,
    "pct": 6,
    "source": "솔티드 콜드폼 크림"
   },
   {
    "category": "시그니처",
    "name": "바다소금라떼",
    "spec": "16oz",
    "kcal": 397,
    "totalG": 25,
    "addedG": 15,
    "pct": 30,
    "source": "솔티드 폼크림, 연유시럽"
   },
   {
    "category": "라떼",
    "name": "바닐라라떼",
    "spec": "16oz",
    "kcal": 242,
    "totalG": 21,
    "addedG": 11,
    "pct": 22,
    "source": "바닐라 시럽"
   },
   {
    "category": "라떼",
    "name": "연유라떼",
    "spec": "16oz",
    "kcal": 301,
    "totalG": 31,
    "addedG": 21,
    "pct": 42,
    "source": "가당 연유"
   },
   {
    "category": "시그니처",
    "name": "딸기 스노잉",
    "spec": "24oz",
    "kcal": 352,
    "totalG": 46,
    "addedG": 36,
    "pct": 72,
    "source": "딸기 과육청, 우유스노우"
   },
   {
    "category": "시그니처",
    "name": "망고 스노잉",
    "spec": "24oz",
    "kcal": 491,
    "totalG": 76,
    "addedG": 66,
    "pct": 132,
    "source": "망고 가당 퓨레, 크림폼"
   },
   {
    "category": "스무디/프라페",
    "name": "초코칩 프라페",
    "spec": "24oz",
    "kcal": 498,
    "totalG": 72,
    "addedG": 61.5,
    "pct": 123,
    "source": "초코시럽, 초코칩"
   },
   {
    "category": "스무디/프라페",
    "name": "민트초코 프라페",
    "spec": "24oz",
    "kcal": 543,
    "totalG": 67,
    "addedG": 56.5,
    "pct": 113,
    "source": "민트초코 가당 파우더"
   },
   {
    "category": "에이드",
    "name": "청포도에이드",
    "spec": "24oz",
    "kcal": 180,
    "totalG": 42,
    "addedG": 42,
    "pct": 84,
    "source": "청포도청, 탄산수"
   }
  ]
 },
 {
  "id": "tenpercent",
  "name": "텐퍼센트커피",
  "volume": "레귤러 (커피류 약 10~16oz, 음료류 약 16~20oz)",
  "rows": [
   {
    "category": "에스프레소",
    "name": "아메리카노",
    "spec": "ICE",
    "kcal": 12,
    "totalG": 0,
    "addedG": 0,
    "pct": 0,
    "source": "없음"
   },
   {
    "category": "라떼",
    "name": "카페라떼",
    "spec": "ICE",
    "kcal": 148,
    "totalG": 9.5,
    "addedG": 0,
    "pct": 0,
    "source": "우유 유당"
   },
   {
    "category": "시그니처",
    "name": "텐라떼 (8~10oz 소형)",
    "spec": "ICE",
    "kcal": 254.9,
    "totalG": 22.6,
    "addedG": 15,
    "pct": 30,
    "source": "수제 달콤크림, 농축우유"
   },
   {
    "category": "라떼",
    "name": "바닐라빈라떼",
    "spec": "ICE",
    "kcal": 192,
    "totalG": 24.5,
    "addedG": 15,
    "pct": 30,
    "source": "천연 바닐라빈 시럽"
   },
   {
    "category": "라떼",
    "name": "돌체라떼",
    "spec": "ICE",
    "kcal": 260,
    "totalG": 32,
    "addedG": 22.5,
    "pct": 45,
    "source": "연유 베이스"
   },
   {
    "category": "라떼",
    "name": "달고나라떼",
    "spec": "ICE",
    "kcal": 290,
    "totalG": 38,
    "addedG": 28.5,
    "pct": 57,
    "source": "수제 달고나 토핑, 시럽"
   },
   {
    "category": "논커피",
    "name": "하동말차라떼",
    "spec": "ICE",
    "kcal": 220,
    "totalG": 26,
    "addedG": 16.5,
    "pct": 33,
    "source": "가당 하동말차 파우더"
   },
   {
    "category": "논커피",
    "name": "리얼초코",
    "spec": "ICE",
    "kcal": 320,
    "totalG": 39,
    "addedG": 29.5,
    "pct": 59,
    "source": "다크초콜릿 베이스"
   },
   {
    "category": "스무디/프라페",
    "name": "스트로베리 스무디",
    "spec": "ICE",
    "kcal": 310,
    "totalG": 52,
    "addedG": 45,
    "pct": 90,
    "source": "딸기 과육 퓨레"
   },
   {
    "category": "에이드/티",
    "name": "자몽에이드",
    "spec": "ICE",
    "kcal": 170,
    "totalG": 38,
    "addedG": 38,
    "pct": 76,
    "source": "생자몽 과육 가당청"
   },
   {
    "category": "에이드/티",
    "name": "피치아이스티",
    "spec": "ICE",
    "kcal": 155,
    "totalG": 33,
    "addedG": 33,
    "pct": 66,
    "source": "복숭아 아이스티 농축액"
   }
  ]
 }
];
