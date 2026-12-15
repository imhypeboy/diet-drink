import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BRANDS, ENTRIES } from "./report-menus";
import { BAR_MAX_G, DEFAULT_FILTERS, filterMenus, parseFilters, serializeFilters, sugarDisplay } from "./catalog";

describe("총당류 표기", () => {
  it("표에 숫자가 없는 행과 불검출 행에 0g, 등급이나 환산값을 만들지 않는다", () => {
    expect(sugarDisplay({ totalG: 0, zeroKind: "blank" })).toEqual({ measured: false, label: "표에 수치 없음" });
    expect(sugarDisplay({ totalG: 0, zeroKind: "nd" })).toEqual({ measured: false, label: "불검출" });
  });
  it("명시된 0g과 양수의 작은 값은 구분한다", () => {
    expect(sugarDisplay({ totalG: 0 })).toMatchObject({ measured: true, count: "0개", percent: "0%" });
    expect(sugarDisplay({ totalG: 0.1 })).toMatchObject({ count: "1개 미만", percent: "1% 미만" });
  });
  it("원자료의 소수 둘째 자리와 36개 시각화 상한을 보존한다", () => {
    expect(sugarDisplay({ totalG: 40.55 })).toMatchObject({ grams: "40.55" });
    expect(sugarDisplay({ totalG: 111.6 })).toMatchObject({ count: "36개 이상", percent: "223%" });
  });
  it("100g을 넘는 두 메뉴의 막대가 같은 길이로 잘리지 않는다", () => {
    const smaller = sugarDisplay({ totalG: 105 });
    const bigger = sugarDisplay({ totalG: 111.6 });
    expect(smaller.measured && bigger.measured && smaller.bar < bigger.bar).toBe(true);
    expect(sugarDisplay({ totalG: BAR_MAX_G })).toMatchObject({ bar: 1 });
  });
});

describe("공유 주소와 필터", () => {
  it("기본 카페도 분류를 복원한다", () => {
    const filters = { ...DEFAULT_FILTERS, category: "라떼" };
    expect(parseFilters(serializeFilters(filters))).toEqual(filters);
    expect(filterMenus(filters).every((m) => m.brandId === "mega" && m.category === "라떼")).toBe(true);
  });
  it("유효하지 않은 카페, 분류, 정렬을 복원하지 않는다", () => {
    expect(parseFilters("?b=__unknown__&c=없는분류&s=other")).toEqual(DEFAULT_FILTERS);
  });
  it("기존 검색 주소는 전체 카페를 대상으로 하며 검색 도중 카페를 좁혀도 검색어를 유지한다", () => {
    const global = parseFilters("?b=starbucks&q=라떼");
    expect(new Set(filterMenus(global).map((e) => e.brandId)).size).toBeGreaterThan(1);
    const scoped = { ...global, withinBrand: true };
    const results = filterMenus(parseFilters(serializeFilters(scoped)));
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((e) => e.brandId === "starbucks" && e.name.includes("라떼"))).toBe(true);
  });
  it("초성, 공백 무시, 영문 대소문자와 결과 없음", () => {
    expect(filterMenus(parseFilters("?q=ㅇㅁㄹㅋㄴ")).some((e) => e.name === "아메리카노")).toBe(true);
    expect(filterMenus(parseFilters("?q=카페 라떼")).length).toBeGreaterThan(0);
    expect(filterMenus(parseFilters("?q=soft")).length).toBeGreaterThan(0);
    expect(filterMenus(parseFilters("?q=없는음료123"))).toEqual([]);
  });
  it.each(["low", "high"])("당류 %s 정렬에서 수치 없는 항목은 맨 뒤다", (sort) => {
    const rows = filterMenus(parseFilters(`?b=tenbillion&s=${sort}`));
    const firstUnknown = rows.findIndex((e) => e.zeroKind);
    expect(firstUnknown).toBeGreaterThan(0);
    expect(rows.slice(firstUnknown).every((e) => e.zeroKind)).toBe(true);
  });
});

describe("수집 표의 배포 조건", () => {
  it("모든 행이 메뉴가 있는 카페 하나에 속하며 식별자가 중복되지 않는다", () => {
    expect(BRANDS.length).toBeGreaterThan(0);
    expect(BRANDS.every((b) => b.count > 0)).toBe(true);
    expect(new Set(BRANDS.map((b) => b.id)).size).toBe(BRANDS.length);
    expect(BRANDS.reduce((sum, b) => sum + b.count, 0)).toBe(ENTRIES.length);
    expect(new Set(ENTRIES.map((e) => e.id)).size).toBe(ENTRIES.length);
  });
  it("이름, 조건, 수치 범위와 공개 링크의 프로토콜을 검증한다", () => {
    expect(ENTRIES.filter((e) =>
      !e.name.trim() || !e.spec.trim() || !Number.isFinite(e.totalG) || e.totalG < 0 ||
      (e.kcal !== undefined && (!Number.isFinite(e.kcal) || e.kcal < 0)) ||
      (e.sourceUrl && new URL(e.sourceUrl).protocol !== "https:") ||
      (e.zeroKind && e.totalG !== 0),
    )).toEqual([]);
  });
  it("실제 표의 미기재 및 불검출 회귀 사례를 확인한다", () => {
    expect(ENTRIES.find((e) => e.brandId === "tenbillion" && e.name === "제로 레몬에이드")?.zeroKind).toBe("blank");
    expect(ENTRIES.find((e) => e.brandId === "paiks" && e.name === "우바홍차")?.zeroKind).toBe("nd");
  });
  it("메뉴에 연결한 이미지와 각설탕 파일은 모두 배포 폴더에 있다", () => {
    const images = new Set(["sugar-cube", ...ENTRIES.map((e) => e.image).filter(Boolean)]);
    expect([...images].filter((name) => !existsSync(`public/drinks/${name}.webp`))).toEqual([]);
  });
});
