"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { BRAND, MILKS, SYRUPS } from "@/lib/sample-data";
import { BRANDS, REPORT_MENUS } from "@/lib/report-menus";
import {
  LEVEL_LABEL,
  defaultChoice,
  isCustomizable,
  matchesQuery,
  nutrition,
  recommend,
  sugarCubes,
  sugarLevel,
} from "@/lib/sugar";
import type { Choice, Menu, MilkType, SyrupType } from "@/lib/types";
import { useReducedMotion, useTweenedNumber, useWakeLock, useWebGLSupport } from "./hooks";
import { MAX_CUBES } from "@/lib/sugar";

const SugarScene = dynamic(() => import("@/three/SugarScene"), { ssr: false });

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
const g1 = (n: number) => (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, "");

export function SweetSwapApp() {
  const reduced = useReducedMotion();
  const webgl = useWebGLSupport();

  const [brandId, setBrandId] = useState(BRANDS[0].id);
  const brand = BRANDS.find((b) => b.id === brandId)!;
  const MENUS = useMemo(() => REPORT_MENUS.filter((m) => m.brandId === brandId), [brandId]);
  const [menuId, setMenuId] = useState(MENUS[0].id);
  const menu = MENUS.find((m) => m.id === menuId) ?? MENUS[0];
  const [choice, setChoice] = useState<Choice>(() => defaultChoice(MENUS[0]));
  const [query, setQuery] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [pulse, setPulse] = useState(0);

  const base = useMemo(() => nutrition(menu, defaultChoice(menu)), [menu]);
  const now = useMemo(() => nutrition(menu, choice), [menu, choice]);
  const recs = useMemo(() => recommend(menu), [menu]);
  const level = sugarLevel(now.sugarG);
  const cubes = sugarCubes(now.sugarG);
  const changed = JSON.stringify(choice) !== JSON.stringify(defaultChoice(menu));

  const shownSugar = useTweenedNumber(now.sugarG, reduced);
  const shownCubes = useTweenedNumber(cubes, reduced);

  const filtered = MENUS.filter((m) => matchesQuery(m.name, query));

  function pickBrand(id: string) {
    if (id === brandId) return;
    const first = REPORT_MENUS.find((m) => m.brandId === id)!;
    setBrandId(id);
    setMenuId(first.id);
    setChoice(defaultChoice(first));
    setQuery("");
  }

  function pickMenu(m: Menu) {
    if (m.id === menuId) return;
    setMenuId(m.id);
    setChoice(defaultChoice(m));
  }

  function updateChoice(next: Partial<Choice>) {
    setChoice((c) => {
      const merged = { ...c, ...next };
      if (merged.syrup !== "none" && merged.pumps === 0) merged.pumps = 1;
      return merged;
    });
    setPulse((p) => p + 1);
  }

  const reductionPct = base.sugarG > 0 ? Math.round(((base.sugarG - now.sugarG) / base.sugarG) * 100) : 0;

  return (
    <div className="shell">
      <header className="topbar">
        <h1 className="wordmark">스윗스왑</h1>
        <p className="sample-tag">
          조사 보고서 기반 수치예요. 브랜드 공식 자료로 확인하기 전이라 달라질 수 있어요.
        </p>
      </header>

      <main className="layout">
        {/* 3D 무대 */}
        <section className="stage" aria-label={`${menu.name} 당류 시각화`}>
          <div className="stage-canvas" aria-hidden="true">
            {webgl ? (
              <SugarScene
                look={menu.look}
                menuKey={menu.id}
                cubes={cubes}
                pulseKey={pulse}
                reducedMotion={reduced}
              />
            ) : webgl === false ? (
              <FallbackCubes count={cubes} />
            ) : null}
          </div>

          <div className="readout" data-level={level}>
            <p className="readout-menu">{brand.name} · {menu.name}</p>
            <p className="readout-grams" aria-live="polite">
              <span className="num">{g1(shownSugar)}</span>
              <span className="unit">g</span>
              <span className="sr-only">당류 {g1(now.sugarG)}그램</span>
            </p>
            <p className="readout-meta">
              <span className="level-dot" aria-hidden="true" />
              당류 {LEVEL_LABEL[level]}, 각설탕 {cubes === 0 ? "1개 미만" : `약 ${Math.round(shownCubes)}개`}
              {cubes > MAX_CUBES ? ` (화면엔 ${MAX_CUBES}개까지)` : ""}
            </p>
            {changed && reductionPct > 0 && (
              <p className="readout-saved">
                원래 {g1(base.sugarG)}g에서 {reductionPct}% 덜었어요
              </p>
            )}
          </div>
        </section>

        <div className="panel">
          {/* 브랜드 고르기 */}
          <section className="block" aria-labelledby="brand-h">
            <div className="block-head">
              <h2 id="brand-h">브랜드</h2>
              <span className="hint">{brand.volume}</span>
            </div>
            <ul className="menu-rail" role="list">
              {BRANDS.map((b) => (
                <li key={b.id}>
                  <button type="button" className="menu-chip brand-chip" aria-pressed={b.id === brandId} onClick={() => pickBrand(b.id)}>
                    <span className="chip-name">{b.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* 메뉴 고르기 */}
          <section className="block" aria-labelledby="menu-h">
            <div className="block-head">
              <h2 id="menu-h">메뉴</h2>
              <label className="search">
                <span className="sr-only">메뉴 검색</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="검색 (초성도 돼요)"
                />
              </label>
            </div>
            {filtered.length === 0 ? (
              <div className="empty">
                <p>&lsquo;{query}&rsquo;에 맞는 메뉴가 없어요.</p>
                <button type="button" className="link-btn" onClick={() => setQuery("")}>
                  전체 메뉴 보기
                </button>
              </div>
            ) : (
              <ul className="menu-rail" role="list">
                {filtered.map((m) => {
                  const n = nutrition(m, defaultChoice(m));
                  const lv = sugarLevel(n.sugarG);
                  return (
                    <li key={m.id}>
                      <button
                        type="button"
                        className="menu-chip"
                        aria-pressed={m.id === menuId}
                        onClick={() => pickMenu(m)}
                      >
                        <span className="swatch" style={{ ["--c" as string]: m.look.liquid, ["--t" as string]: m.look.top ?? m.look.liquid }} aria-hidden="true" />
                        <span className="chip-name">{m.name}</span>
                        <span className="chip-sugar" data-level={lv}>
                          {g1(n.sugarG)}g {LEVEL_LABEL[lv]}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* 첨가당 추정 */}
          <section className="block estimate" aria-labelledby="est-h">
            <h2 id="est-h">이 중 첨가당은</h2>
            <p className="estimate-value">
              약 {g1(now.addedMin)}{now.addedMax !== now.addedMin ? `~${g1(now.addedMax)}` : ""}g
            </p>
            <p className="note">
              {menu.addedG !== undefined
                ? `총당류 ${g1(now.sugarG)}g 중 시럽·소스·파우더 등으로 더해진 당의 보고서 추정값이에요. 공식 자료로 확인하기 전 값이에요.`
                : menu.milkMl > 0 && choice.milk === "whole"
                ? `우유 속 유당(약 ${g1(now.lactoseG)}g)을 빼고 계산했어요. 우유 양이 공개되지 않아 범위로 보여드려요.`
                : "우유가 없거나 식물성 우유라서, 당류 대부분이 첨가당일 가능성이 높아요."}
            </p>
          </section>

          {/* 옵션 */}
          {isCustomizable(menu) ? (
            <section className="block" aria-labelledby="opt-h">
              <div className="block-head">
                <h2 id="opt-h">옵션 바꿔보기</h2>
                {changed && (
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => {
                      setChoice(defaultChoice(menu));
                      setPulse((p) => p + 1);
                    }}
                  >
                    처음 레시피로
                  </button>
                )}
              </div>

              <fieldset className="field">
                <legend>{menu.syrupFlavor} 시럽</legend>
                <div className="seg">
                  {(["classic", "light", "none"] as SyrupType[]).map((s) => (
                    <label key={s} className="seg-item">
                      <input
                        type="radio"
                        name="syrup"
                        checked={choice.syrup === s}
                        onChange={() => updateChoice({ syrup: s })}
                      />
                      <span>
                        {SYRUPS[s].label}
                        {SYRUPS[s].extraWon > 0 && <small>+{won(SYRUPS[s].extraWon)}</small>}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {choice.syrup !== "none" && (
                <div className="field">
                  <label htmlFor="pumps" className="field-label">
                    시럽 양 <strong>{choice.pumps}펌프</strong>
                    <span className="hint">기본 {menu.defaultPumps}펌프</span>
                  </label>
                  <input
                    id="pumps"
                    type="range"
                    min={1}
                    max={Math.max(menu.defaultPumps + 1, 4)}
                    step={1}
                    value={choice.pumps}
                    onChange={(e) => updateChoice({ pumps: Number(e.target.value) })}
                    className="range"
                  />
                </div>
              )}

              {menu.milkMl > 0 && (
                <fieldset className="field">
                  <legend>우유</legend>
                  <div className="seg">
                    {(["whole", "oat", "almond"] as MilkType[]).map((m) => (
                      <label key={m} className="seg-item">
                        <input
                          type="radio"
                          name="milk"
                          checked={choice.milk === m}
                          onChange={() => updateChoice({ milk: m })}
                        />
                        <span>
                          {MILKS[m].label}
                          {MILKS[m].extraWon > 0 && <small>+{won(MILKS[m].extraWon)}</small>}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <Compare before={base.sugarG} after={now.sugarG} beforeKcal={base.kcal} afterKcal={now.kcal} />

              {now.hasSugarAlcohol && (
                <p className="caution" role="note">
                  라이트 시럽에는 대체당이 들어 있어요. 많이 마시면 사람에 따라 배가 아프거나 설사를 할 수 있어요.
                </p>
              )}
            </section>
          ) : menu.addedG !== undefined && base.sugarG === 0 ? null : (
            <section className="block premix" aria-labelledby="pre-h">
              <h2 id="pre-h">{menu.addedG !== undefined ? "같은 브랜드에서 더 낮은 메뉴" : "이 메뉴는 당을 빼기 어려워요"}</h2>
              <p className="note">
                {menu.addedG !== undefined
                  ? "보고서에는 옵션별 수치가 없어서, 같은 브랜드에서 당류가 더 낮은 메뉴를 보여드려요."
                  : "베이스에 당이 미리 섞여 나오는 메뉴라 옵션으로 줄일 수 없어요. 대신 같은 종류에서 당이 적은 메뉴를 골라보세요."}
              </p>
              <ul className="alt-list" role="list">
                {MENUS.filter((m) => m.id !== menu.id)
                  .map((m) => ({ m, n: nutrition(m, defaultChoice(m)) }))
                  .filter(({ n }) => n.sugarG < base.sugarG)
                  .sort((a, b) => a.n.sugarG - b.n.sugarG)
                  .slice(0, 3)
                  .map(({ m, n }) => (
                    <li key={m.id}>
                      <button type="button" className="alt-btn" onClick={() => pickMenu(m)}>
                        <span>{m.name}</span>
                        <span>{g1(n.sugarG)}g</span>
                      </button>
                    </li>
                  ))}
              </ul>
            </section>
          )}

          {/* 추천 */}
          {recs.length > 0 && (
            <section className="block" aria-labelledby="rec-h">
              <h2 id="rec-h">당을 가장 많이 줄이는 조합</h2>
              <ol className="recs">
                {recs.map((r, i) => {
                  const active = JSON.stringify(r.choice) === JSON.stringify(choice);
                  return (
                    <li key={i} className="rec" data-active={active}>
                      <div className="rec-main">
                        <p className="rec-changes">{r.changes.join(", ")}</p>
                        <p className="rec-meta">
                          {g1(base.sugarG)}g에서 {g1(r.nutrition.sugarG)}g, {r.reductionPct}% 줄어요.{" "}
                          {r.tasteNote}.
                          {r.nutrition.extraWon > 0 ? ` 추가 ${won(r.nutrition.extraWon)}.` : " 추가금 없음."}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="rec-apply"
                        aria-pressed={active}
                        onClick={() => {
                          setChoice(r.choice);
                          setPulse((p) => p + 1);
                        }}
                      >
                        {active ? "적용됨" : "적용"}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          <footer className="disclaimer">
            참고용 추정치이며 의학적 조언이 아니에요. 실제 값은 매장과 레시피에 따라 달라요.
          </footer>
        </div>
      </main>

      {menu.priceWon > 0 && (
        <div className="cta-bar">
          <div className="cta-price">
            <span>예상 금액</span>
            <strong>{won(now.priceWon)}</strong>
          </div>
          <button type="button" className="cta" onClick={() => setSheetOpen(true)}>
            이 옵션으로 주문하기
          </button>
        </div>
      )}

      <OrderSheet open={sheetOpen} onClose={() => setSheetOpen(false)} menu={menu} choice={choice} priceWon={now.priceWon} hasSugarAlcohol={now.hasSugarAlcohol} />
    </div>
  );
}

function Compare({ before, after, beforeKcal, afterKcal }: { before: number; after: number; beforeKcal: number; afterKcal: number }) {
  const max = Math.max(before, after, 1);
  return (
    <div className="compare" aria-label={`처음 레시피 ${g1(before)}g, 지금 ${g1(after)}g`}>
      <div className="bar-row">
        <span className="bar-label">처음</span>
        <span className="bar-track">
          <span className="bar before" style={{ width: `${(before / max) * 100}%` }} />
        </span>
        <span className="bar-val">{g1(before)}g, {beforeKcal}kcal</span>
      </div>
      <div className="bar-row">
        <span className="bar-label">지금</span>
        <span className="bar-track">
          <span className="bar after" data-level={sugarLevel(after)} style={{ width: `${(after / max) * 100}%` }} />
        </span>
        <span className="bar-val">{g1(after)}g, {afterKcal}kcal</span>
      </div>
    </div>
  );
}

function OrderSheet({
  open,
  onClose,
  menu,
  choice,
  priceWon,
  hasSugarAlcohol,
}: {
  open: boolean;
  onClose: () => void;
  menu: Menu;
  choice: Choice;
  priceWon: number;
  hasSugarAlcohol: boolean;
}) {
  useWakeLock(open);
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!open) return;
    setDone({});
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const base = defaultChoice(menu);
  const steps: string[] = [`${menu.name} 고르기`];
  if (choice.syrup !== base.syrup) steps.push(`퍼스널 옵션에서 시럽: ${SYRUPS[choice.syrup].appLabel}`);
  if (choice.syrup !== "none" && choice.pumps !== base.pumps) steps.push(`시럽 펌프 수: ${choice.pumps}회`);
  if (menu.milkMl > 0 && choice.milk !== base.milk) steps.push(`우유: ${MILKS[choice.milk].appLabel}`);
  if (steps.length === 1) steps.push("옵션은 바꾸지 않고 그대로 두기");
  steps.push(`결제 금액 확인: ${won(priceWon)}`);

  return (
    <div className="sheet-root" data-open={open} aria-hidden={!open}>
      <div className="sheet-scrim" onClick={onClose} />
      <div
        ref={ref}
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-h"
        tabIndex={-1}
      >
        <div className="sheet-grip" aria-hidden="true" />
        <h2 id="sheet-h">{BRAND.appName} 앱에서 이 순서로 누르세요</h2>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={i}>
              <label className="step" data-done={!!done[i]}>
                <input
                  type="checkbox"
                  checked={!!done[i]}
                  onChange={() => setDone((d) => ({ ...d, [i]: !d[i] }))}
                  tabIndex={open ? 0 : -1}
                />
                <span className="step-num" aria-hidden="true">{i + 1}</span>
                <span className="step-text">{s}</span>
              </label>
            </li>
          ))}
        </ol>
        {hasSugarAlcohol && <p className="caution">대체당이 들어 있어요. 많이 마시면 배가 아플 수 있어요.</p>}
        <p className="note">화면이 열려 있는 동안 꺼지지 않게 해뒀어요.</p>
        <button type="button" className="cta wide" onClick={onClose} tabIndex={open ? 0 : -1}>
          닫기
        </button>
      </div>
    </div>
  );
}

function FallbackCubes({ count }: { count: number }) {
  return (
    <div className="fallback">
      {Array.from({ length: Math.min(count, MAX_CUBES) }, (_, i) => (
        <span key={i} className="fallback-cube" />
      ))}
    </div>
  );
}
