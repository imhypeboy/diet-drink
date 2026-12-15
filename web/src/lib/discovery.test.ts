import { expect, it } from "vitest";
import { DISCOVERY, loopPosition } from "./discovery";
import { ENTRIES } from "./report-menus";
import { filterMenus, DEFAULT_FILTERS } from "./catalog";

it("카드는 수치와 이미지가 있는 실제 메뉴로 구성되며 모두 정확한 원본 결과로 연결된다", () => {
  expect(DISCOVERY).toHaveLength(7);
  expect(new Set(DISCOVERY.map((e) => e.id)).size).toBe(DISCOVERY.length);
  for (const e of DISCOVERY) {
    expect(ENTRIES).toContain(e);
    expect(e.zeroKind).toBeUndefined();
    expect(e.image).toBeTruthy();
    expect(filterMenus({ ...DEFAULT_FILTERS, brandId: e.brandId, query: e.name, withinBrand: true })).toContain(e);
  }
});

it("오른쪽에서 왼쪽으로 이동하다 동일한 반복 구간에서 끊김 없이 내부 위치로 돌아온다", () => {
  const width = 1050;
  expect(loopPosition(200 + 2, width)).toBe(202);
  expect(loopPosition(1049 + 1, width)).toBe(0);
  expect(loopPosition(1049 + 2, width)).toBe(1);
  expect(loopPosition(1049 + 2, width)).toBe(loopPosition(1, width));
  expect(loopPosition(-1, width)).toBe(1049);
  expect(loopPosition(40, 0)).toBe(0);
  expect(loopPosition(40, NaN)).toBe(0);
});
