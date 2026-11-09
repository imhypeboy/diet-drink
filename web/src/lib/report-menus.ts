import { REPORT_BRANDS } from "./report-data";
import type { Category, DrinkLook, Menu } from "./types";

/**
 * 조사 보고서(docs/research/cafe-sugar-report.md) 수치를 그대로 옮긴 메뉴.
 * ⚠️ 브랜드 공식 자료로 확인하기 전 값이라 verified=false. 공식 값으로 교체 예정.
 */
export interface Brand {
  id: string;
  name: string;
  volume: string;
}

export const BRANDS: Brand[] = REPORT_BRANDS.map(({ id, name, volume }) => ({ id, name, volume }));

const CATEGORY: Record<string, Category> = {
  에스프레소: "커피", 라떼: "커피", 커피: "커피", 더블샷: "커피", 시그니처: "커피",
  논커피: "논커피", "음료/라떼": "논커피", "에이드/주스": "티·에이드", 음료: "티·에이드",
  "에이드/티": "티·에이드", 에이드: "티·에이드", 티: "티·에이드", "티/에이드": "티·에이드",
  티바나: "티·에이드", 피지오: "티·에이드", "스파클링/티": "티·에이드", 블렌딩티: "티·에이드", 주스: "티·에이드",
  "저당/제로": "커피",
  프라페: "블렌디드", "쉐이크/프라페": "블렌디드", 프라푸치노: "블렌디드", 블렌디드: "블렌디드",
  할리치노: "블렌디드", 빽스치노: "블렌디드", 플랫치노: "블렌디드", "스무디/프라페": "블렌디드",
};

/** 메뉴 이름에서 컵 색을 정한다 (위에 있는 규칙이 먼저). 3D 씬 표현용이라 수치와 무관. */
const LOOKS: Array<[RegExp, DrinkLook]> = [
  [/블루|유니콘/, { liquid: "#5aa9e6", iced: true }],
  [/체리/, { liquid: "#c0394f", iced: true }],
  [/딸기|스트로베리/, { liquid: "#ea7c93", top: "#fbe3e8", iced: true }],
  [/망고/, { liquid: "#f2b53a", iced: true }],
  [/청포도|샤인머스캣|라임/, { liquid: "#b6d86a", iced: true }],
  [/자몽|오렌지/, { liquid: "#ee8a6b", iced: true }],
  [/복숭아|피치|꿀복숭아/, { liquid: "#e8955a", iced: true }],
  [/레몬|유자|아이스티/, { liquid: "#f1d65a", iced: true }],
  [/말차|녹차|그린티/, { liquid: "#8fae5e", top: "#e4efcf", iced: true }],
  [/민트/, { liquid: "#7fd1b8", top: "#e2f6ef", iced: true }],
  [/초코|모카|자바칩|돼지바|토피넛/, { liquid: "#6e4430", top: "#c9a58a", iced: true }],
  [/쿠키|퐁크러쉬|팝콘/, { liquid: "#b99a78", top: "#f1e6d6", iced: true }],
  [/아메리카노|콜드브루|앗!메리카노/, { liquid: "#2f1d12", iced: true }],
  [/연유|돌체|달고나|꿀|바닐라|카라멜|원조|빽스치노|스노/, { liquid: "#d8b98c", top: "#f3e6d0", iced: true }],
  [/라떼/, { liquid: "#cfae82", top: "#f3e6d0", iced: true }],
];
const DEFAULT_LOOK: DrinkLook = { liquid: "#cfae82", top: "#f3e6d0", iced: true };

function lookFor(name: string): DrinkLook {
  return LOOKS.find(([re]) => re.test(name))?.[1] ?? DEFAULT_LOOK;
}

export const REPORT_MENUS: Menu[] = REPORT_BRANDS.flatMap((b) =>
  b.rows.map((r, i): Menu => ({
    id: `${b.id}-${i}`,
    brandId: b.id,
    name: r.name,
    category: CATEGORY[r.category] ?? "커피",
    type: "PREMIX",
    priceWon: 0, // 보고서에 가격 없음
    kcalBase: r.kcal,
    fixedSugarG: r.totalG,
    defaultPumps: 0,
    milkMl: 0,
    defaultMilk: "none",
    addedG: r.addedG,
    spec: r.spec,
    ingredients: r.source,
    verified: false,
    look: lookFor(r.name),
  })),
);
