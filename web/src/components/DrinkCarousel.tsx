"use client";

import { useEffect, useRef, useState } from "react";
import { DISCOVERY, loopPosition } from "@/lib/discovery";
import type { DrinkEntry } from "@/lib/report-menus";

const PX_PER_SECOND = 23;

export function DrinkCarousel({ onPick }: { onPick: (entry: DrinkEntry) => void }) {
  const viewport = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const stop = useRef({ hover: false, focus: false, pointer: false, pauseUntil: 0 });
  const [motion, setMotion] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const changed = () => { setMotion(!mq.matches); if (mq.matches && viewport.current && second.current) {
      const left = viewport.current.scrollLeft;
      if (left >= second.current.offsetLeft) viewport.current.scrollLeft = loopPosition(left, second.current.offsetLeft);
    } };
    changed();
    mq.addEventListener("change", changed);
    return () => mq.removeEventListener("change", changed);
  }, []);

  useEffect(() => {
    let frame = 0, previous = 0, fraction = 0;
    const step = (now: number) => {
      const el = viewport.current, start = first.current, copy = second.current;
      const { hover, focus, pointer, pauseUntil } = stop.current;
      if (el && start && copy && previous && !hover && !focus && !pointer && now >= pauseUntil && !document.hidden) {
        const span = copy.offsetLeft - start.offsetLeft;
        const max = el.scrollWidth - el.clientWidth;
        if (span > 0 && max >= span) {
          fraction += Math.min(now - previous, 48) * PX_PER_SECOND / 1000;
          const distance = Math.trunc(fraction);
          if (distance) {
            fraction -= distance;
            el.scrollLeft = loopPosition(el.scrollLeft + distance, span);
          }
        }
      }
      previous = now;
      frame = requestAnimationFrame(step);
    };
    if (motion && !paused) frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [motion, paused]);

  if (DISCOVERY.length < 2) return null;
  const endPointer = () => { stop.current.pointer = false; stop.current.pauseUntil = performance.now() + 800; };
  function card(e: DrinkEntry, copy: boolean) {
    return (
      <button type="button" className="drink-card" key={e.id} tabIndex={copy ? -1 : undefined}
        onPointerDown={copy ? (ev) => { if (ev.pointerType === "mouse") ev.preventDefault(); } : undefined}
        onClick={() => onPick(e)}>
        <span className="drink-card-art">
          <img src={`/drinks/${e.image}.webp`} alt="" width={900} height={1200} loading="lazy" decoding="async" />
        </span>
        <span className="drink-card-copy">
          <span className="drink-card-brand">{e.brandName}</span>
          <span className="drink-card-name">{e.name}</span>
          <span className="drink-card-sugar"><span className="sr-only">총당류 </span>{e.totalG}g</span>
        </span>
      </button>
    );
  }

  return (
    <section className="discovery" aria-labelledby="discovery-title">
      <div className="discovery-head">
        <h2 id="discovery-title">음료 둘러보기</h2>
        {motion && (
          <button type="button" className="discovery-toggle" onClick={() => setPaused((v) => !v)}>
            {paused ? "재생" : "일시정지"}<span className="sr-only"> · 음료 카드 자동 이동</span>
          </button>
        )}
      </div>
      <div ref={viewport} className="discovery-viewport"
        onMouseEnter={() => { stop.current.hover = true; }}
        onMouseLeave={() => { stop.current.hover = false; }}
        onFocusCapture={() => { stop.current.focus = true; }}
        onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) stop.current.focus = false; }}
        onPointerDown={() => { stop.current.pointer = true; }} onPointerUp={endPointer} onPointerCancel={endPointer}
        onWheel={() => { stop.current.pauseUntil = performance.now() + 800; }}>
        <div className="discovery-track">
          <div className="discovery-set" ref={first}>{DISCOVERY.map((e) => card(e, false))}</div>
          {motion && (
            <div className="discovery-set" ref={second} aria-hidden="true">{DISCOVERY.map((e) => card(e, true))}</div>
          )}
        </div>
      </div>
    </section>
  );
}
