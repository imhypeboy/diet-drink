import { BRANDS, ENTRIES, ZERO_LABEL, type DrinkEntry } from "./report-menus";
import { CONFIG, matchesQuery, MAX_CUBES, sugarCubes, sugarLevel } from "./sugar";

export const SORTS = [
  { id: "low", label: "당류 낮은 순" },
  { id: "high", label: "당류 높은 순" },
  { id: "name", label: "이름순" },
] as const;
type Sort = typeof SORTS[number]["id"];

export interface Filters {
  brandId: string;
  category: string;
  query: string;
  sort: Sort;
  /** 기존 q 링크는 모든 카페 검색. 검색 후 카페를 직접 고른 경우에만 범위를 좁힌다. */
  withinBrand: boolean;
}

export const DEFAULT_FILTERS: Filters = {
  brandId: BRANDS[0].id, category: "", query: "", sort: "high", withinBrand: false,
};

export function isGlobal(filters: Filters) {
  return !!filters.query.trim() && !filters.withinBrand;
}

export function parseFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  const requested = BRANDS.find((b) => b.id === params.get("b"));
  const brand = requested ?? BRANDS[0];
  const category = params.get("c") ?? "";
  const query = params.get("q")?.trim() ?? "";
  return {
    brandId: brand.id,
    category: brand.categories.includes(category) ? category : "",
    query,
    sort: SORTS.find((s) => s.id === params.get("s"))?.id ?? DEFAULT_FILTERS.sort,
    withinBrand: !!query && params.get("scope") === "brand" && (!params.has("b") || !!requested),
  };
}

export function serializeFilters(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.brandId !== DEFAULT_FILTERS.brandId) params.set("b", filters.brandId);
  if (filters.sort !== DEFAULT_FILTERS.sort) params.set("s", filters.sort);
  if (filters.query.trim()) {
    params.set("q", filters.query.trim());
    if (filters.withinBrand) params.set("scope", "brand");
  }
  if (filters.category) params.set("c", filters.category);
  return params.toString();
}

const names = new Intl.Collator("ko");
export function filterMenus(filters: Filters) {
  const global = isGlobal(filters);
  const query = filters.query.trim().toLowerCase();
  const rows = ENTRIES.filter((e) =>
    (global || (e.brandId === filters.brandId && (!filters.category || e.category === filters.category))) &&
    (!query || matchesQuery(e.name.toLowerCase(), query)),
  );
  return rows.sort((a, b) => {
    if (filters.sort !== "name") {
      // 표의 '-'와 불검출은 0g인 메뉴가 아니다. 수치가 있는 결과를 항상 먼저 보여 준다.
      if (!!a.zeroKind !== !!b.zeroKind) return a.zeroKind ? 1 : -1;
      if (a.totalG !== b.totalG) return filters.sort === "low" ? a.totalG - b.totalG : b.totalG - a.totalG;
    }
    return names.compare(a.name, b.name) || names.compare(a.spec, b.spec);
  });
}

// 총당류를 비교할 때만 쓰는 눈금. 유리당 섭취량이나 개인별 권고량이 아니다.
export const REFERENCE_G = 50;
export const BAR_MAX_G = Math.max(1, ...ENTRIES.filter((e) => !e.zeroKind).map((e) => e.totalG));

export function sugarDisplay({ totalG, zeroKind }: Pick<DrinkEntry, "totalG" | "zeroKind">) {
  if (zeroKind) return { measured: false as const, label: ZERO_LABEL[zeroKind] };
  const cubes = sugarCubes(totalG);
  const count = totalG === 0 ? "0개" : totalG < CONFIG.sugarCubeG
    ? "1개 미만" : cubes > MAX_CUBES ? `${MAX_CUBES}개 이상` : `약 ${cubes}개`;
  const pct = Math.round((totalG / REFERENCE_G) * 100);
  return {
    measured: true as const,
    grams: String(totalG),
    cubes,
    count,
    level: sugarLevel(totalG),
    percent: totalG > 0 && pct === 0 ? "1% 미만" : `${pct}%`,
    bar: totalG / BAR_MAX_G,
  };
}
