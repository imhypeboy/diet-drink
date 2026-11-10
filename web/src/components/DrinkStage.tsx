import { MAX_CUBES } from "@/lib/sugar";

/** 한 줄에 놓는 각설탕 수. 아래에서부터 벽돌처럼 엇갈려 쌓는다. */
const COLS = 8;

/**
 * 사전 렌더 음료 이미지 + 데이터 개수만큼 쌓이는 각설탕.
 * 이미지와 각설탕은 같은 Blender 장면(조명·카메라 각도)에서 찍은 것이다. tools/blender/render_drinks.py
 */
export function DrinkStage({ image, cubes, menuKey }: { image: string; cubes: number; menuKey: string }) {
  const n = Math.min(Math.max(0, cubes), MAX_CUBES);
  return (
    <div className="dstage">
      {/* 장식 이미지: 수치는 옆의 글자가 전달한다. 메뉴가 바뀔 때마다 아래에서 위로 차오른다 */}
      <img className="dstage-drink" key={`drink-${menuKey}`} src={`/drinks/${image}.webp`} alt="" width={900} height={1200} decoding="async" />
      <div className="dstage-cubes" key={menuKey}>
        {Array.from({ length: n }, (_, i) => {
          const row = Math.floor(i / COLS);
          const col = i % COLS;
          return (
            <img
              key={i}
              className="dstage-cube"
              src="/drinks/sugar-cube.webp"
              alt=""
              width={160}
              height={154}
              style={{ ["--c" as string]: col + (row % 2) * 0.5, ["--r" as string]: row, ["--i" as string]: i }}
            />
          );
        })}
      </div>
    </div>
  );
}
