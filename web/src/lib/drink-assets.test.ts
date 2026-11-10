import { expect, test } from "vitest";
import { assetKey, drinkImage } from "./drink-assets";

test("외형 그룹과 온도", () => {
  expect(assetKey("아메리카노", "ICE, 20oz")).toBe("americano-ice");
  expect(assetKey("카페라떼", "HOT, 12oz")).toBe("latte-hot");
  expect(assetKey("딸기라떼", "ICE")).toBe("strawberry-latte-ice");
  expect(assetKey("청포도에이드", "ICE")).toBe("ade-green");
  expect(assetKey("쿠키프라페", "ICE")).toBe("frappe-cookie");
  expect(assetKey("딸기퐁크러쉬", "ICE")).toBe("pong-pink");
  expect(assetKey("블루베리요거트스무디", "ICE")).toBe("smoothie-purple");
  expect(assetKey("아인슈페너", "HOT")).toBe("einspanner-hot");
});

test("이미지가 없는 그룹은 undefined", () => {
  expect(drinkImage("인절미 컵빙수", "")).toBeUndefined();
  expect(drinkImage("소프트 아이스크림컵", "")).toBe("softserve-cup");
  expect(drinkImage("딸기라떼", "ICE")).toBe("strawberry-latte");
});
