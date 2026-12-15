import { ENTRIES, type DrinkEntry } from "./report-menus";

/** 식별자가 갱신돼도 현재 수집표에서 실제 항목을 고른다. 순서는 매장의 인기나 건강 평가가 아니다. */
const picks = [
  ["mega", "블루베리요거트스무디", ""],
  ["paiks", "아메리카노", "ICED"],
  ["starbucks", "제주 말차 라떼", ""],
  ["hio", "카페라떼", "ICE"],
  ["mega", "딸기라떼", "ICE"],
  ["starbucks", "자몽 허니 블랙 티", ""],
  ["mega", "쿠키프라페", ""],
] as const;

export const DISCOVERY = picks
  .map(([brand, name, temp]) => ENTRIES.find((e) => e.brandId === brand && e.name === name && e.spec.startsWith(temp) && e.image && !e.zeroKind))
  .filter((e): e is DrinkEntry => !!e);

/** 두 동일 구간의 경계는 화면상 같은 위치다. */
export function loopPosition(position: number, span: number): number {
  if (!Number.isFinite(position) || !Number.isFinite(span) || span <= 0) return 0;
  return ((position % span) + span) % span;
}
