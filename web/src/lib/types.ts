export type MenuType = "CUSTOMIZABLE" | "PREMIX";
export type Category = "커피" | "논커피" | "티·에이드" | "블렌디드";

export type SyrupType = "classic" | "light" | "none";
export type MilkType = "whole" | "oat" | "almond" | "none";

/** 3D 씬에서 음료를 그릴 때 쓰는 모양 정보 */
export interface DrinkLook {
  liquid: string; // 음료 본체 색
  top?: string; // 위층(우유 거품, 크림 등) 색
  drizzle?: string; // 드리즐 색 (휘핑이 없을 때는 수면 위에 얹는다)
  /** 휘핑크림을 얹는다 (프라푸치노·프라페·쉐이크류). 이름 기준 연출이며 실제 토핑과 다를 수 있다. */
  whip?: boolean;
  /** 휘핑 위·유리 안쪽에 두르는 소스 색 (카라멜·초코) */
  sauce?: string;
  /** 위에 하얀 한 스쿱을 얹는다 (요거트스무디) */
  scoop?: boolean;
  /** 아래가 진한 층을 이루는 질감 (블루베리 스무디) */
  swirl?: boolean;
  iced: boolean;
  /** 뜨거운 음료 (출처의 온도 표기가 HOT). 손잡이 달린 머그와 김으로 그린다. */
  hot?: boolean;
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
