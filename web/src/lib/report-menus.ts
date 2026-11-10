import { CATEGORY_ORDER, categoryFor } from "./category";
import { drinkImage } from "./drink-assets";
import { REPORT_BRANDS, REPORT_ROWS, type SourceGrade } from "./report-data";
import type { DrinkLook } from "./types";

/**
 * 조사 보고서 v2(2026-11-09)와 v3(docs/research/cafe-sugar-report-v3.md, 2026-11-10)의 값.
 * 모두 '총당류'이며 첨가당은 어떤 출처에서도 분리 표시되지 않아 값이 없습니다.
 */
export const RESEARCH_DATE = "2026-11-10";

export interface Brand {
  id: string;
  name: string;
  count: number;
  /** 분류가 있는 브랜드의 분류 목록 (등장 순서) */
  categories: string[];
}

export interface DrinkEntry {
  id: string;
  brandId: string;
  brandName: string;
  /** 브랜드 안의 분류 (메가처럼 메뉴가 많은 브랜드만) */
  category?: string;
  name: string;
  /** 온도·크기 표기 (출처 그대로) */
  spec: string;
  totalG: number;
  kcal?: number;
  grade: SourceGrade;
  sourceUrl?: string;
  note?: string;
  /** 0g인 이유가 '실제 0'이 아닌 경우: 표에 수치가 없어 0으로 옮김 / 불검출 / 단위 없음 */
  zeroKind?: "blank" | "nd";
  look: DrinkLook;
  /** 사전 렌더 이미지(web/public/drinks/<이름>.webp). 외형이 맞는 메뉴에만 붙인다 */
  image?: string;
}

/** 0g 행이 정말 0인지, 표기 때문에 0으로 옮겨진 것인지 가려낸다 (0과 데이터 없음 구분) */
export function zeroKindOf(totalG: number, note?: string): DrinkEntry["zeroKind"] {
  if (totalG !== 0 || !note) return undefined;
  if (/수치 없음/.test(note)) return "blank";
  if (/불검출/.test(note)) return "nd";
  return undefined;
}

export const ZERO_LABEL: Record<NonNullable<DrinkEntry["zeroKind"]>, string> = {
  blank: "표에 수치 없음",
  nd: "불검출",
};

export const GRADE_LABEL: Record<SourceGrade, string> = {
  official: "공식",
  publicdb: "비공식",
  thirdparty: "비공식",
  secondary: "비공식",
};

export const GRADE_DESC: Record<SourceGrade, string> = {
  official: "브랜드 공식 페이지·공지에서 직접 확인한 표시값",
  publicdb: "식약처 데이터라고 밝힌 제3자 사이트의 전재값",
  thirdparty: "공식 출처를 밝힌 제3자 사이트의 전재값, 기준일 미확인",
  secondary: "후기·집계 자료의 값, 공식 원문과 판매 여부 미확인",
};

/** 메뉴 이름에서 컵 색을 정한다 (위에 있는 규칙이 먼저). 3D 씬 표현용이라 수치와 무관. */
const LOOKS: Array<[RegExp, DrinkLook]> = [
  [/블루베리/, { liquid: "#c47fb0", iced: true }], // 블루레몬(파랑)보다 먼저: 블루베리 스무디는 보라빛 분홍이다
  [/블루|유니콘/, { liquid: "#5aa9e6", iced: true }],
  [/체리/, { liquid: "#c0394f", iced: true }],
  [/딸기|스트로베리|아사이/, { liquid: "#ea7c93", top: "#fbe3e8", iced: true }],
  [/망고/, { liquid: "#f2b53a", iced: true }],
  [/청포도|샤인머스캣|라임/, { liquid: "#b6d86a", iced: true }],
  [/자몽|오렌지|레모네이드|레몬|레모니/, { liquid: "#ee9a5b", iced: true }],
  [/복숭아|피치|석류|히비스커스|블루베리/, { liquid: "#e8795a", iced: true }],
  [/유자|아이스티|얼 ?그레이/, { liquid: "#d9a441", iced: true }],
  [/말차|녹차|그린티/, { liquid: "#8fae5e", top: "#e4efcf", iced: true }],
  [/민트/, { liquid: "#7fd1b8", top: "#e2f6ef", iced: true }],
  [/초코|초콜릿|모카|자바|너티|흑당|브라운버터|까망|흑임자/, { liquid: "#6e4430", top: "#c9a58a", iced: true }],
  [/쿠키|오레오|요거트|스무디|프라페|프라푸치노/, { liquid: "#cdb59a", top: "#f4ece0", iced: true }],
  [/아메리카노|콜드 ?브루|에스프레소|오늘의 커피|헛개|아메리터|앗/, { liquid: "#2f1d12", iced: true }],
  [/연유|돌체|달고나|꿀|바닐라|카라멜|마키아또|마끼아또|미숫가루/, { liquid: "#d8b98c", top: "#f3e6d0", iced: true }],
  [/라떼|카푸치노|브레베/, { liquid: "#cfae82", top: "#f3e6d0", iced: true }],
];
const DEFAULT_LOOK: DrinkLook = { liquid: "#cfae82", top: "#f3e6d0", iced: true };

/**
 * 토핑은 이름으로 정한 연출이다 (출처에 토핑 정보가 없다).
 * 휘핑: 프라푸치노·프라페·쉐이크·퐁크러쉬·빽스치노. 소스: 초코/카라멜 계열 이름.
 */
const WHIP_RE = /프라푸치노|프라페|쉐이크|퐁크러쉬|빽스치노/;
const CHOCO_RE = /초코|초콜릿|모카|자바|너티|오레오|쿠키/;
const CARAMEL_RE = /카라멜|마키아또|마끼아또|달고나|팝콘/;
const BLENDED_RE = /스무디|프라페|쉐이크|퐁크러쉬|프라푸치노|블렌디드|빽스치노/; // 갈아 만든 음료는 얼음 조각이 보이지 않는다
const SCOOP_RE = /요거트스무디/;
const SAUCE_CHOCO = "#3a2216";
const SAUCE_CARAMEL = "#b8651b";

/** 색을 조금 더 진하고 선명하게 (HSL에서 채도↑, 명도↓). 3D에서 밝은 조명을 받아도 칙칙하게 바래지 않게 한다. */
function vivid(hex: string, sat = 1.22, light = 0.93): string {
  const n = parseInt(hex.slice(1), 16);
  const r0 = ((n >> 16) & 255) / 255;
  const g0 = ((n >> 8) & 255) / 255;
  const b0 = (n & 255) / 255;
  const max = Math.max(r0, g0, b0);
  const min = Math.min(r0, g0, b0);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r0 ? (g0 - b0) / d + (g0 < b0 ? 6 : 0) : max === g0 ? (b0 - r0) / d + 2 : (r0 - g0) / d + 4;
    h /= 6;
  }
  s = Math.min(1, s * sat);
  const l2 = Math.min(1, l * light);
  const q = l2 < 0.5 ? l2 * (1 + s) : l2 + s - l2 * s;
  const p = 2 * l2 - q;
  const f = (t0: number) => {
    const t = (t0 + 1) % 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  return "#" + [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
}

function lookFor(name: string, spec: string): DrinkLook {
  const base = LOOKS.find(([re]) => re.test(name))?.[1] ?? DEFAULT_LOOK;
  const whip = WHIP_RE.test(name);
  const sauce = CHOCO_RE.test(name) ? SAUCE_CHOCO : CARAMEL_RE.test(name) ? SAUCE_CARAMEL : undefined;
  // 휘핑이 있으면 위층 띠(거품) 대신 휘핑이 얹힌다. 휘핑이 없는 마키아또류는 기존처럼 수면 드리즐.
  const look: DrinkLook = { ...base, liquid: vivid(base.liquid) };
  if (BLENDED_RE.test(name)) look.iced = false;
  // 온도는 출처의 표기(HOT)를 그대로 따른다. 이름으로 짐작하지 않는다.
  if (/\bHOT\b/i.test(spec)) {
    look.hot = true;
    look.iced = false;
  }
  if (SCOOP_RE.test(name)) look.scoop = true;
  if (/블루베리/.test(name) && BLENDED_RE.test(name)) look.swirl = true;
  if (whip) {
    look.whip = true;
    delete look.top;
    if (sauce) look.sauce = sauce;
  } else if (sauce && CARAMEL_RE.test(name)) {
    look.drizzle = sauce;
  }
  return look;
}

const order = (c: string) => {
  const i = (CATEGORY_ORDER as readonly string[]).indexOf(c);
  return i < 0 ? 99 : i;
};
// 공통 분류만 쓰는 카페는 정해진 순서로, 출처 분류가 섞인 카페는 처음 나온 순서 그대로
const sortCats = (cs: string[]) => (cs.every((c) => order(c) < 99) ? [...cs].sort((a, b) => order(a) - order(b)) : cs);
const brandName = new Map<string, string>(REPORT_BRANDS.map((b) => [b.id, b.name]));

export const ENTRIES: DrinkEntry[] = REPORT_ROWS.map((r, i) => ({
  id: `${r.brand}-${i}`,
  brandId: r.brand,
  brandName: brandName.get(r.brand) ?? r.brand,
  category: categoryFor(r.name, r.category),
  name: r.name,
  spec: r.spec,
  totalG: r.totalG,
  kcal: r.kcal,
  grade: r.grade,
  sourceUrl: r.sourceUrl,
  note: r.note,
  zeroKind: zeroKindOf(r.totalG, r.note),
  look: lookFor(r.name, r.spec),
  image: drinkImage(r.name, r.spec),
}));

export const BRANDS: Brand[] = REPORT_BRANDS.map((b) => {
  const mine = ENTRIES.filter((e) => e.brandId === b.id);
  return {
    id: b.id,
    name: b.name,
    count: mine.length,
    categories: sortCats([...new Set(mine.map((e) => e.category).filter((c): c is string => !!c))]),
  };
});
