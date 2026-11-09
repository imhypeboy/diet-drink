import type { Menu, MilkType, SyrupType } from "./types";

/**
 * ⚠️ 샘플 데이터입니다. 실제 브랜드 메뉴·영양성분·가격이 아닙니다.
 * 화면과 모션을 만들기 위한 가상의 "샘플카페" 값이며,
 * 1주차에 공식 자료로 확인한 값(출처 URL·확인일 포함)으로 교체합니다.
 */
export const BRAND = {
  name: "샘플카페",
  appName: "샘플오더",
};

export const SYRUPS: Record<SyrupType, { label: string; appLabel: string; sugarPerPumpG: number; kcalPerPump: number; extraWon: number; sugarAlcohol: boolean }> = {
  classic: { label: "기본 시럽", appLabel: "기본 시럽", sugarPerPumpG: 5, kcalPerPump: 20, extraWon: 0, sugarAlcohol: false },
  light: { label: "라이트 시럽", appLabel: "라이트 시럽으로 변경", sugarPerPumpG: 0.5, kcalPerPump: 4, extraWon: 300, sugarAlcohol: true },
  none: { label: "시럽 빼기", appLabel: "시럽 없이", sugarPerPumpG: 0, kcalPerPump: 0, extraWon: 0, sugarAlcohol: false },
};

export const MILKS: Record<MilkType, { label: string; appLabel: string; sugarPerMl: number; kcalPerMl: number; extraWon: number }> = {
  whole: { label: "우유", appLabel: "우유(기본)", sugarPerMl: 0.048, kcalPerMl: 0.65, extraWon: 0 },
  oat: { label: "오트", appLabel: "오트 밀크로 변경", sugarPerMl: 0.03, kcalPerMl: 0.45, extraWon: 500 },
  almond: { label: "아몬드", appLabel: "아몬드 밀크로 변경", sugarPerMl: 0.002, kcalPerMl: 0.15, extraWon: 500 },
  none: { label: "없음", appLabel: "-", sugarPerMl: 0, kcalPerMl: 0, extraWon: 0 },
};

export const MENUS: Menu[] = [
  {
    id: "vanilla-latte", name: "바닐라 라떼", category: "커피", type: "CUSTOMIZABLE",
    priceWon: 4500, kcalBase: 10, fixedSugarG: 0, syrupFlavor: "바닐라", defaultPumps: 3,
    milkMl: 250, defaultMilk: "whole",
    look: { liquid: "#d8b98c", top: "#f3e6d0", iced: true },
  },
  {
    id: "hazelnut-latte", name: "헤이즐넛 라떼", category: "커피", type: "CUSTOMIZABLE",
    priceWon: 4500, kcalBase: 10, fixedSugarG: 0, syrupFlavor: "헤이즐넛", defaultPumps: 3,
    milkMl: 250, defaultMilk: "whole",
    look: { liquid: "#b88a5c", top: "#ead6bb", iced: true },
  },
  {
    id: "caramel-macchiato", name: "카라멜 마키아토", category: "커피", type: "CUSTOMIZABLE",
    priceWon: 5000, kcalBase: 40, fixedSugarG: 6, syrupFlavor: "바닐라", defaultPumps: 3,
    milkMl: 250, defaultMilk: "whole",
    look: { liquid: "#c99a62", top: "#f5ead8", drizzle: "#a8621e", iced: true },
  },
  {
    id: "choco-latte", name: "초코 라떼", category: "논커피", type: "CUSTOMIZABLE",
    priceWon: 4800, kcalBase: 60, fixedSugarG: 8, syrupFlavor: "초콜릿", defaultPumps: 4,
    milkMl: 280, defaultMilk: "whole",
    look: { liquid: "#6e4430", top: "#c9a58a", iced: false },
  },
  {
    id: "peach-tea", name: "복숭아 아이스티", category: "티·에이드", type: "PREMIX",
    priceWon: 3500, kcalBase: 150, fixedSugarG: 36, defaultPumps: 0,
    milkMl: 0, defaultMilk: "none",
    look: { liquid: "#e8955a", iced: true },
  },
  {
    id: "lemon-ade", name: "레몬 에이드", category: "티·에이드", type: "PREMIX",
    priceWon: 4200, kcalBase: 190, fixedSugarG: 45, defaultPumps: 0,
    milkMl: 0, defaultMilk: "none",
    look: { liquid: "#f1d65a", iced: true },
  },
  {
    id: "strawberry-blended", name: "딸기 블렌디드", category: "블렌디드", type: "PREMIX",
    priceWon: 5500, kcalBase: 250, fixedSugarG: 52, defaultPumps: 0,
    milkMl: 150, defaultMilk: "whole",
    look: { liquid: "#ea7c93", top: "#fbe3e8", iced: false }, isSeasonal: true,
  },
  {
    id: "americano", name: "아메리카노", category: "커피", type: "CUSTOMIZABLE",
    priceWon: 2500, kcalBase: 10, fixedSugarG: 0, syrupFlavor: "기본", defaultPumps: 0,
    milkMl: 0, defaultMilk: "none",
    look: { liquid: "#2f1d12", iced: true },
  },
];
