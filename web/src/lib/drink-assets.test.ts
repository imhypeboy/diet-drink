import { expect, test } from "vitest";
import { assetKey, drinkImage } from "./drink-assets";

test("외형 그룹과 온도", () => {
  expect(assetKey("아메리카노", "ICE, 20oz")).toBe("americano-ice");
  expect(assetKey("카페라떼", "HOT, 12oz")).toBe("latte-hot");
  expect(assetKey("딸기라떼", "ICE")).toBe("strawberry-latte-ice");
  expect(assetKey("청포도에이드", "ICE")).toBe("ade-green");
  expect(assetKey("쿠키프라페", "ICE")).toBe("frappe-choco");
});

test("이미지가 없는 그룹은 undefined", () => {
  expect(drinkImage("쿠키프라페", "ICE")).toBeUndefined();
  expect(drinkImage("딸기라떼", "ICE")).toBe("strawberry-latte");
});
