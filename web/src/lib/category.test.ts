import { describe, expect, it } from "vitest";
import { categoryOf } from "./category";

describe("categoryOf", () => {
  it("이름으로 메가식 분류를 정한다", () => {
    expect(categoryOf("아메리카노")).toBe("커피");
    expect(categoryOf("바닐라빈크림아메리카노")).toBe("커피");
    expect(categoryOf("카페 라떼")).toBe("라떼");
    expect(categoryOf("그린티라떼")).toBe("라떼");
    expect(categoryOf("솔티드밀크카라멜")).toBe("라떼");
    expect(categoryOf("너티초콜릿")).toBe("라떼");
    expect(categoryOf("밀크티")).toBe("티");
    expect(categoryOf("자몽허니블랙티")).toBe("티");
    expect(categoryOf("디카페인 콜드브루 라떼")).toBe("디카페인");
    expect(categoryOf("콜드브루 라떼")).toBe("콜드브루");
    expect(categoryOf("레몬에이드")).toBe("에이드·주스");
    expect(categoryOf("딸기 주스")).toBe("에이드·주스");
    expect(categoryOf("망고 스무디")).toBe("스무디·프라페");
    expect(categoryOf("초코 쉐이크")).toBe("스무디·프라페");
    expect(categoryOf("소프트 아이스크림 콘")).toBe("디저트");
    expect(categoryOf("구미식 사이다 수박화채")).toBe("에이드·주스");
    expect(categoryOf("바닐라 아포가토")).toBe("커피");
  });
});
