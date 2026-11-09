import { describe, expect, it } from "vitest";
import { MENUS } from "./sample-data";
import { defaultChoice, matchesQuery, nutrition, recommend, sugarCubes, sugarLevel } from "./sugar";

const menu = (id: string) => MENUS.find((m) => m.id === id)!;

describe("sugarLevel", () => {
  it("경계값에서 등급이 나뉜다", () => {
    expect(sugarLevel(12.4)).toBe("low");
    expect(sugarLevel(12.5)).toBe("mid");
    expect(sugarLevel(24.9)).toBe("mid");
    expect(sugarLevel(25)).toBe("high");
    expect(sugarLevel(49.9)).toBe("high");
    expect(sugarLevel(50)).toBe("very-high");
  });
});

describe("sugarCubes", () => {
  it("3g 기준으로 반올림한다", () => {
    expect(sugarCubes(0)).toBe(0);
    expect(sugarCubes(4)).toBe(1);
    expect(sugarCubes(4.6)).toBe(2);
  });
});

describe("nutrition", () => {
  it("첨가당 추정 하한은 0 미만이 되지 않는다", () => {
    const m = menu("vanilla-latte");
    const n = nutrition(m, { syrup: "none", pumps: 0, milk: "whole" });
    expect(n.addedMin).toBe(0);
    expect(n.addedMax).toBeGreaterThanOrEqual(n.addedMin);
  });

  it("시럽 빼기를 선택하면 펌프 수와 상관없이 시럽 당이 0", () => {
    const m = menu("vanilla-latte");
    const a = nutrition(m, { syrup: "none", pumps: 3, milk: "whole" });
    const b = nutrition(m, { syrup: "none", pumps: 0, milk: "whole" });
    expect(a.sugarG).toBe(b.sugarG);
  });

  it("라이트 시럽은 대체당 주의 대상", () => {
    const m = menu("vanilla-latte");
    expect(nutrition(m, { syrup: "light", pumps: 2, milk: "whole" }).hasSugarAlcohol).toBe(true);
    expect(nutrition(m, defaultChoice(m)).hasSugarAlcohol).toBe(false);
  });
});

describe("recommend", () => {
  it("원래보다 당이 줄어드는 조합만, 최대 3개, 당류 오름차순", () => {
    const m = menu("vanilla-latte");
    const base = nutrition(m, defaultChoice(m)).sugarG;
    const recs = recommend(m);
    expect(recs.length).toBeLessThanOrEqual(3);
    expect(recs.length).toBeGreaterThan(0);
    for (const r of recs) expect(r.nutrition.sugarG).toBeLessThan(base);
    for (let i = 1; i < recs.length; i++) {
      expect(recs[i].nutrition.sugarG).toBeGreaterThanOrEqual(recs[i - 1].nutrition.sugarG);
    }
  });

  it("PREMIX 메뉴는 추천하지 않는다", () => {
    expect(recommend(menu("lemon-ade"))).toEqual([]);
  });
});

describe("matchesQuery", () => {
  it("부분 문자열과 초성 모두 찾는다", () => {
    expect(matchesQuery("바닐라 라떼", "라떼")).toBe(true);
    expect(matchesQuery("바닐라 라떼", "ㅂㄴㄹ")).toBe(true);
    expect(matchesQuery("바닐라 라떼", "ㅋㄹ")).toBe(false);
  });
});
