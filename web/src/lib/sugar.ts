import { MILKS, SYRUPS } from "./sample-data";
import type { Choice, Menu, MilkType, Nutrition, SugarLevel, SyrupType } from "./types";

/** 화면에 쌓는 각설탕 최대 개수 */
export const MAX_CUBES = 36;

/** 설정값: 바꿀 수 있게 한곳에 둔다 */
export const CONFIG = {
  sugarCubeG: 3, // 각설탕 1개 ≈ 3g (가정)
  levels: { mid: 12.5, high: 25, veryHigh: 50 }, // WHO 자유당 권고 기준(2,000kcal의 5%·10%)
  lactosePerMl: 0.048, // 우유 100ml당 유당 약 4.8g
  milkMlUncertainty: 0.2, // 우유 용량 추정 ±20%
};

const round1 = (n: number) => Math.round(n * 10) / 10;

export function defaultChoice(menu: Menu): Choice {
  return {
    syrup: menu.syrupFlavor && menu.defaultPumps > 0 ? "classic" : "none",
    pumps: menu.defaultPumps,
    milk: menu.defaultMilk,
  };
}

export function isCustomizable(menu: Menu): boolean {
  return menu.type === "CUSTOMIZABLE" && !!menu.syrupFlavor;
}

export function nutrition(menu: Menu, choice: Choice): Nutrition {
  const pumps = choice.syrup === "none" ? 0 : choice.pumps;
  const syrup = SYRUPS[choice.syrup];
  const milk = MILKS[menu.milkMl > 0 ? choice.milk : "none"];

  const syrupSugar = syrup.sugarPerPumpG * pumps;
  const milkSugar = milk.sugarPerMl * menu.milkMl;
  const sugarG = round1(menu.fixedSugarG + syrupSugar + milkSugar);
  const kcal = Math.round(menu.kcalBase + syrup.kcalPerPump * pumps + milk.kcalPerMl * menu.milkMl);

  const extraWon = (pumps > 0 ? syrup.extraWon : 0) + (menu.milkMl > 0 ? milk.extraWon : 0);

  // 첨가당 추정: 총당류에서 유당 추정치를 뺀다. 우유 용량은 공개되지 않는다는 전제로 범위를 둔다.
  const lactoseG = choice.milk === "whole" ? menu.milkMl * CONFIG.lactosePerMl : 0;
  const lo = lactoseG * (1 - CONFIG.milkMlUncertainty);
  const hi = lactoseG * (1 + CONFIG.milkMlUncertainty);
  const plantSugar = choice.milk !== "whole" ? milkSugar : 0;
  // 보고서 기반 메뉴는 보고서의 추정 첨가당을 그대로 쓴다.
  const reported = menu.addedG !== undefined;
  const addedMin = reported ? menu.addedG! : round1(Math.max(0, sugarG - hi - plantSugar));
  const addedMax = reported ? menu.addedG! : round1(Math.max(0, sugarG - lo));

  return {
    sugarG,
    kcal,
    extraWon,
    priceWon: menu.priceWon + extraWon,
    lactoseG: reported ? round1(Math.max(0, sugarG - menu.addedG!)) : round1(lactoseG),
    addedMin,
    addedMax,
    hasSugarAlcohol: syrup.sugarAlcohol && pumps > 0,
  };
}

export function sugarLevel(sugarG: number): SugarLevel {
  const { mid, high, veryHigh } = CONFIG.levels;
  if (sugarG >= veryHigh) return "very-high";
  if (sugarG >= high) return "high";
  if (sugarG >= mid) return "mid";
  return "low";
}

export const LEVEL_LABEL: Record<SugarLevel, string> = {
  low: "낮음",
  mid: "보통",
  high: "높음",
  "very-high": "매우 높음",
};

export function sugarCubes(sugarG: number): number {
  return Math.round(sugarG / CONFIG.sugarCubeG);
}

export interface Recommendation {
  choice: Choice;
  nutrition: Nutrition;
  reductionPct: number;
  changes: string[];
  tasteNote: string;
}

function describeChanges(menu: Menu, base: Choice, c: Choice): string[] {
  const out: string[] = [];
  if (c.syrup !== base.syrup) {
    out.push(c.syrup === "none" ? "시럽 빼기" : `${SYRUPS[c.syrup].label}으로 변경`);
  }
  if (c.syrup !== "none" && c.pumps !== base.pumps) out.push(`시럽 ${c.pumps}펌프`);
  if (menu.milkMl > 0 && c.milk !== base.milk) out.push(`${MILKS[c.milk].label}로 변경`);
  return out;
}

function tasteNote(base: Choice, c: Choice): string {
  if (c.syrup === "none") return "단맛이 확실히 줄어요";
  if (c.syrup === "light" && c.pumps >= base.pumps) return "단맛은 비슷하게, 끝맛이 조금 달라요";
  if (c.pumps < base.pumps) return "단맛이 조금 줄어요";
  return "맛 변화가 적어요";
}

/** 기획서 3.3: 완전탐색 → 당류 감소량, 추가금, 변경 수 순 정렬 → 상위 N개 */
export function recommend(menu: Menu, limit = 3): Recommendation[] {
  if (!isCustomizable(menu)) return [];
  const base = defaultChoice(menu);
  const baseN = nutrition(menu, base);

  const syrups: SyrupType[] = ["classic", "light", "none"];
  const milks: MilkType[] = menu.milkMl > 0 ? ["whole", "oat", "almond"] : ["none"];
  const results: Recommendation[] = [];
  const seen = new Set<string>();

  for (const syrup of syrups) {
    const pumpOptions = syrup === "none" ? [0] : Array.from({ length: menu.defaultPumps }, (_, i) => i + 1);
    for (const pumps of pumpOptions) {
      for (const milk of milks) {
        const c: Choice = { syrup, pumps, milk };
        const key = `${syrup}-${pumps}-${milk}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const n = nutrition(menu, c);
        if (n.sugarG >= baseN.sugarG) continue;
        const changes = describeChanges(menu, base, c);
        if (changes.length === 0) continue;
        results.push({
          choice: c,
          nutrition: n,
          reductionPct: Math.round(((baseN.sugarG - n.sugarG) / baseN.sugarG) * 100),
          changes,
          tasteNote: tasteNote(base, c),
        });
      }
    }
  }

  results.sort(
    (a, b) =>
      b.nutrition.sugarG !== a.nutrition.sugarG
        ? a.nutrition.sugarG - b.nutrition.sugarG
        : a.nutrition.extraWon !== b.nutrition.extraWon
          ? a.nutrition.extraWon - b.nutrition.extraWon
          : a.changes.length - b.changes.length,
  );
  return results.slice(0, limit);
}

/** 한글 초성 검색 */
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
export function toChosung(s: string): string {
  return Array.from(s)
    .map((ch) => {
      const code = ch.charCodeAt(0) - 0xac00;
      if (code < 0 || code > 11171) return ch;
      return CHO[Math.floor(code / 588)];
    })
    .join("");
}

export function matchesQuery(name: string, q: string): boolean {
  const query = q.replace(/\s/g, "");
  if (!query) return true;
  const plain = name.replace(/\s/g, "");
  if (plain.includes(query)) return true;
  return /^[ㄱ-ㅎ]+$/.test(query) && toChosung(plain).includes(query);
}
