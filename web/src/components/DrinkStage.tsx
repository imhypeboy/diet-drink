import { useEffect, useRef, useState } from "react";
import { MAX_CUBES } from "@/lib/sugar";

/** 한 줄에 놓는 각설탕 수. 아래에서부터 벽돌처럼 엇갈려 쌓는다. */
const COLS = 8;
/** 교차 페이드 시간(ms). globals.css의 --t-swap과 같아야 한다 */
const SWAP_MS = 240;

const src = (image: string) => `/drinks/${image}.webp`;

/**
 * 사전 렌더 음료 이미지 + 데이터 개수만큼 쌓이는 각설탕.
 * 이미지와 각설탕은 같은 Blender 장면(조명·카메라 각도)에서 찍은 것이다. tools/blender/render_drinks.py
 *
 * 여러 음료를 연속으로 누르는 상황 기준의 이미지 전환:
 * - 첫 진입: 1초 동안 살짝 올라오며 등장
 * - 다른 이미지: 위치는 그대로, 0.24초 교차 페이드
 * - 같은 이미지를 쓰는 메뉴: 이미지 모션 없음
 * - 빠른 연속 선택: 전환을 쌓지 않는다. 화면에는 "보이는 것"과 "사라지는 것" 두 장까지만 있고,
 *   새 이미지는 다 받은 뒤에, 그때도 마지막 선택일 때만 바꾼다(늦게 받은 이전 이미지는 버린다).
 */
export function DrinkStage({ image, cubes, menuKey }: { image: string; cubes: number; menuKey: string }) {
  const [shown, setShown] = useState(image); // 지금 보이는 이미지
  const [leaving, setLeaving] = useState<string | null>(null); // 사라지는 중인 이미지
  const [entered, setEntered] = useState(false); // 첫 등장이 끝났는가(한 번이라도 바뀌었는가)
  const [ready, setReady] = useState(false); // 첫 이미지를 다 받았는가
  const shownRef = useRef(image);
  const wanted = useRef(image);

  useEffect(() => {
    wanted.current = image;
    if (image === shownRef.current) return; // 같은 이미지를 쓰는 메뉴: 그대로 둔다
    let alive = true;
    let done = false;
    const swap = () => {
      if (done || !alive || wanted.current !== image) return; // 그 사이 다른 음료를 골랐으면 버린다
      done = true;
      setLeaving(shownRef.current);
      shownRef.current = image;
      setShown(image);
      setEntered(true);
    };
    const pre = new Image();
    pre.onload = swap;
    pre.onerror = swap;
    pre.src = src(image);
    if (pre.complete) swap(); // 이미 받아 둔 이미지는 바로
    return () => {
      alive = false;
    };
  }, [image]);

  // 사라지는 이미지는 페이드가 끝나면 치운다. 그 전에 또 바뀌면 타이머를 새로 건다(쌓이지 않는다)
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setLeaving(null), SWAP_MS + 20);
    return () => clearTimeout(t);
  }, [leaving, shown]);

  const n = Math.min(Math.max(0, cubes), MAX_CUBES);
  return (
    <div className="dstage">
      {/* 장식 이미지: 수치는 옆의 글자가 전달한다 */}
      {leaving && leaving !== shown && (
        <img className="dstage-drink is-out" key={`out-${leaving}`} src={src(leaving)} alt="" width={900} height={1200} />
      )}
      <img
        className={`dstage-drink ${entered ? "is-in" : ready ? "is-enter" : "is-wait"}`}
        key={`in-${shown}`}
        src={src(shown)}
        alt=""
        width={900}
        height={1200}
        decoding="async"
        ref={(el) => {
          if (el?.complete && !ready) setReady(true); // 캐시에 있어 onLoad가 먼저 지나간 경우
        }}
        onLoad={() => setReady(true)}
        onError={() => setReady(true)}
      />
      <div className="dstage-cubes" key={`cubes-${menuKey}`}>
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
