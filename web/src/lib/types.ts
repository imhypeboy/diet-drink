export type MenuType = "CUSTOMIZABLE" | "PREMIX";
export type Category = "커피" | "논커피" | "티·에이드" | "블렌디드";

export type SyrupType = "classic" | "light" | "none";
export type MilkType = "whole" | "oat" | "almond" | "none";

/** 3D 씬에서 음료를 그릴 때 쓰는 모양 정보 */
export interface DrinkLook {
  liquid: string; // 음료 본체 색
  top?: string; // 위층(우유 거품, 크림 등) 색
  drizzle?: string; // 드리즐 색
  iced: boolean;
}

export interface Menu {
  id: string;
  name: string;
  /** 초성 검색용 */
  category: Category;
  type: MenuType;
  priceWon: number;
  kcalBase: number; // 시럽·우유를 뺀 나머지 열량
  /** 시럽·우유 외 재료에 든 당(소스, 드리즐, 베이스 등) */
  fixedSugarG: number;
  syrupFlavor?: string; // "바닐라" 등. 없으면 시럽 옵션 없음
  defaultPumps: number;
  milkMl: number; // 0이면 우유 없음
  defaultMilk: MilkType;
  look: DrinkLook;
  isSeasonal?: boolean;
  /** 조사 보고서 기반 메뉴 전용 */
  brandId?: string;
  /** 보고서의 추정 첨가당(g). 있으면 유당 계산 대신 이 값을 그대로 쓴다 */
  addedG?: number;
  /** 보고서의 ICE/HOT 또는 규격 표기 */
  spec?: string;
  /** 주요 당 원료 */
  ingredients?: string;
  /** 브랜드 공식 자료로 확인했는지. 보고서 값은 false */
  verified?: boolean;
}

export interface Choice {
  syrup: SyrupType;
  pumps: number;
  milk: MilkType;
}

export interface Nutrition {
  sugarG: number;
  kcal: number;
  extraWon: number;
  priceWon: number;
  lactoseG: number;
  /** 첨가당 추정 범위 */
  addedMin: number;
  addedMax: number;
  hasSugarAlcohol: boolean;
}

export type SugarLevel = "low" | "mid" | "high" | "very-high";
