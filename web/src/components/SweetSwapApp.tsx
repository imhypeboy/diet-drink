"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { BRANDS, ENTRIES, GRADE_LABEL, ZERO_LABEL, type DrinkEntry } from "@/lib/report-menus";
import { CONFIG, LEVEL_LABEL, MAX_CUBES, matchesQuery, sugarCubes, sugarLevel } from "@/lib/sugar";
import { DrinkStage } from "./DrinkStage";
import { useReducedMotion, useTweenedNumber, useWebGLSupport } from "./hooks";

const SugarScene = dynamic(() => import("@/three/SugarScene"), { ssr: false });

const g1 = (n: number) => (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, "");
/** 막대의 최대값(g). 1일 권고 50g의 두 배까지 보여준다. */
const BAR_MAX_G = 100;
const WHO_DAILY_G = 50;

type Sort = "low" | "high" | "name";
const SORTS: Array<{ id: Sort; label: string }> = [
  { id: "low", label: "낮은 순" },
  { id: "high", label: "높은 순" },
  { id: "name", label: "이름순" },
];

const byName = (a: DrinkEntry, b: DrinkEntry) => a.name.localeCompare(b.name, "ko") || a.spec.localeCompare(b.spec, "ko");

function sortEntries(pool: DrinkEntry[], sort: Sort): DrinkEntry[] {
  return [...pool].sort((a, b) =>
    sort === "name" ? byName(a, b) : sort === "low" ? a.totalG - b.totalG || byName(a, b) : b.totalG - a.totalG || byName(a, b),
  );
}

/** 목록 행에서는 "크기 미기재/미확인" 같은 빈 정보를 숨긴다 (펼치면 "조건"에 전부 나온다) */
const shortSpec = (spec: string) =>
  spec
    .split(/\s*[,·]\s*/)
    .filter((p) => !/미기재|미확인/.test(p))
    .join(", ");

/** 첫 방문 히어로를 봤다고 기록 (저장소를 못 쓰는 환경이면 조용히 넘어간다) */
function markHeroSeen() {
  try {
    localStorage.setItem("algo-hero-seen", "1");
  } catch {
    /* 사생활 보호 모드 등: 기록하지 못해도 동작에는 문제없다 */
  }
}

const brandEntries =(brandId: string) => ENTRIES.filter((e) => e.brandId === brandId);

export function SweetSwapApp() {
  const reduced = useReducedMotion();
  const webgl = useWebGLSupport();

  const [brandId, setBrandId] = useState(BRANDS[0].id);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("high");
  const [cat, setCat] = useState("");
  const [selectedId, setSelectedId] = useState<string>(() => sortEntries(brandEntries(BRANDS[0].id), "high")[0].id);
  const [open, setOpen] = useState(false);
  const rowRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const heroRef = useRef<HTMLElement>(null);

  const searching = query.trim().length > 0;
  const list = useMemo(() => {
    const pool = searching
      ? ENTRIES.filter((e) => matchesQuery(e.name, query))
      : brandEntries(brandId).filter((e) => !cat || e.category === cat);
    return sortEntries(pool, sort);
  }, [brandId, query, searching, sort, cat]);

  // 목록(브랜드·검색 결과)에 없는 메뉴가 무대에 남지 않게, 선택을 목록 맨 위로 옮긴다
  useEffect(() => {
    if (list.length > 0 && !list.some((e) => e.id === selectedId)) {
      setSelectedId(list[0].id);
      setOpen(false);
    }
  }, [list, selectedId]);

  const entry = ENTRIES.find((e) => e.id === selectedId)!;
  const brand = BRANDS.find((b) => b.id === brandId)!;
  const level = sugarLevel(entry.totalG);
  const cubes = sugarCubes(entry.totalG);
  const shownSugar = useTweenedNumber(entry.totalG, reduced);
  const shownCubes = useTweenedNumber(cubes, reduced);
  const dailyPct = Math.round((entry.totalG / WHO_DAILY_G) * 100);
  const noResult = list.length === 0;
  // 3D는 MAX_CUBES개까지만 쌓는다. 넘으면 글자도 "이상"으로 맞춰 화면 수치와 장면이 어긋나지 않게 한다
  const overCap = cubes > MAX_CUBES;
  const cubesPhrase = cubes === 0 ? "1개 미만" : overCap ? `${MAX_CUBES}개 이상` : `약 ${Math.min(Math.round(shownCubes), MAX_CUBES)}개`;

  function pickBrand(id: string) {
    if (id === brandId && !searching) return;
    setBrandId(id);
    setCat("");
    setQuery("");
    setSelectedId(sortEntries(brandEntries(id), sort)[0].id);
    setOpen(false);
  }

  function pickEntry(e: DrinkEntry) {
    if (e.id === selectedId) {
      setOpen((o) => !o);
      return;
    }
    setSelectedId(e.id);
    setOpen(true);
  }

  // 주소와 상태를 맞춘다: ?b=브랜드&s=정렬&q=검색
  const restored = useRef(false);
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const b = sp.get("b");
    const so = sp.get("s");
    const q = sp.get("q");
    const c = sp.get("c");
    const nextSort = (SORTS.some((x) => x.id === so) ? so : "high") as Sort;
    if (b && BRANDS.some((x) => x.id === b)) {
      setBrandId(b);
      setSelectedId(sortEntries(brandEntries(b), nextSort)[0].id);
    }
    if (so && SORTS.some((x) => x.id === so)) setSort(nextSort);
    if (q) setQuery(q);
    if (c && b && BRANDS.find((x) => x.id === b)?.categories.includes(c)) setCat(c);
    restored.current = true;
  }, []);
  useEffect(() => {
    if (!restored.current) return;
    const sp = new URLSearchParams();
    if (brandId !== BRANDS[0].id) sp.set("b", brandId);
    if (sort !== "high") sp.set("s", sort);
    if (query.trim()) sp.set("q", query.trim());
    if (cat) sp.set("c", cat);
    const qs = sp.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [brandId, sort, query, cat]);

  // 첫 방문 히어로: 화면에서 완전히 벗어나면(스크롤) 본 것으로 기록한다. 이후 방문에는 나오지 않는다.
  useEffect(() => {
    const el = heroRef.current;
    if (!el || getComputedStyle(el).display === "none") return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        markHeroSeen();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function startBrowsing() {
    markHeroSeen();
    document.getElementById("filters")?.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" });
  }

  // 선택한 행이 고정된 무대에 가려지지 않게 맞춘다 (CSS scroll-margin-top과 함께 동작)
  useEffect(() => {
    if (!open) return;
    rowRefs.current[selectedId]?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }, [selectedId, open, reduced]);

  return (
    <div className="app">
      <a className="skip" href="#menu-list">메뉴 목록으로 건너뛰기</a>
      <header className="topbar">
        <h1 className="wordmark">알고 마시자</h1>
        <small className="byline">© 2026 강종호</small>
      </header>

      <main className="layout">
        {/* 첫 방문에만 보이는 소개. 스크롤하면 위로 사라지고 아래의 고정 요약(무대)만 남는다. 960px 이상에서는 쓰지 않는다. */}
        <section className="hero" ref={heroRef} aria-label="소개">
          <p className="hero-eyebrow">
            카페 {BRANDS.length}곳 · {ENTRIES.length}개 메뉴
          </p>
          <h2 className="hero-title">
            한 잔이
            <br />
            각설탕 몇 개일까?
          </h2>
          <p className="hero-sub">카페 음료의 총당류를 각설탕 개수로 바꿔 보여줘요</p>
          <button type="button" className="hero-cta" onClick={startBrowsing}>
            메뉴 보기
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </button>
        </section>

        {/* 무대: 모바일에서는 위에 고정 */}
        <section
          className="stage"
          aria-label="선택한 음료의 당류"
          data-level={noResult ? undefined : level}
          data-empty={noResult || undefined}
          style={{ ["--drink" as string]: noResult ? "transparent" : entry.look.liquid }}
        >
          <div className="stage-canvas" aria-hidden="true">
            {/* 서버에서 미리 그린 이미지가 주소 복원(?b, ?q) 뒤에 남지 않도록, 브라우저에서 준비된 뒤에만 그린다 */}
            {webgl === null ? null : entry.image ? (
              <DrinkStage image={entry.image} cubes={cubes} menuKey={entry.id} />
            ) : webgl ? (
              <SugarScene look={entry.look} menuKey={entry.id} cubes={cubes} pulseKey={0} reducedMotion={reduced} />
            ) : webgl === false ? (
              <FallbackCubes count={cubes} />
            ) : null}
          </div>

          {noResult ? (
            <div className="readout readout-empty">
              <p className="readout-menu" aria-live="polite">검색 결과가 없어요</p>
            </div>
          ) : (
            <div className="readout">
              <p className="readout-menu">
                <span>{entry.brandName}</span> {entry.name}
              </p>
              <p className="readout-kind" aria-hidden="true">총당류</p>
              <p className="readout-grams">
                <span className="num" aria-hidden="true">{g1(shownSugar)}</span>
                <span className="unit" aria-hidden="true">g</span>
                <span className="sr-only" aria-live="polite">
                  {entry.brandName} {entry.name}, 총당류 {g1(entry.totalG)}그램, 각설탕 {cubes === 0 ? "1개 미만" : overCap ? `${MAX_CUBES}개 이상` : `약 ${cubes}개`}, 1일 권고량의 {dailyPct}퍼센트
                </span>
              </p>
              <p className="readout-meta">
                <span className="level-chip" data-level={level} data-over={dailyPct >= 100} key={entry.id}>
                  {LEVEL_LABEL[level]}
                </span>
                <span className="cubes-text">각설탕 {cubesPhrase}</span>
              </p>
            </div>
          )}

          {/* 좌측 하단: 1일 권고 대비(등급 색) + 환산 기준 */}
          {!noResult && (
            <p className="stage-note">
              <span className="stage-pct">
                1일 권고의 {dailyPct}%{dailyPct > 100 ? " 초과" : ""}
              </span>
              <span className="stage-basis">각설탕 1개 = {CONFIG.sugarCubeG}g 기준</span>
            </p>
          )}
        </section>

        <div className="panel">
          <div className="controls" id="filters">
            {/* 묶음 1: 무엇을 볼까 (브랜드 → 그 안의 분류) */}
            <div className="scope">
              <div className="brands" role="group" aria-label="브랜드">
                {BRANDS.map((b) => (
                  <button key={b.id} type="button" className="brand" aria-pressed={!searching && b.id === brandId} onClick={() => pickBrand(b.id)}>
                    {b.name}
                  </button>
                ))}
              </div>

              {!searching && brand.categories.length > 0 && (
                <div className="brands cats" role="group" aria-label="분류">
                  {["", ...brand.categories].map((c) => (
                    <button key={c || "all"} type="button" className="brand" aria-pressed={cat === c} onClick={() => setCat(c)}>
                      {c || "전체"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 묶음 2: 어떻게 찾을까 (검색, 정렬) */}

            <div className="toolbar">
              <label className="search">
                <span className="sr-only">메뉴 검색</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="메뉴 검색"
                  enterKeyHint="search"
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  name="q"
                />
              </label>
              <div className="sorts" role="group" aria-label="정렬">
                {SORTS.map((s) => (
                  <button key={s.id} type="button" aria-pressed={sort === s.id} onClick={() => setSort(s.id)}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <h2 className="sr-only" id="menu-list" tabIndex={-1}>메뉴 목록</h2>
          {searching && (
            <p className="count" aria-live="polite">
              {`‘${query.trim()}’ 검색 결과 ${list.length}개`}
            </p>
          )}

          {list.length === 0 ? (
            <div className="empty">
              <p>‘{query.trim()}’에 맞는 메뉴가 없어요.</p>
              <button type="button" className="link-btn" onClick={() => setQuery("")}>
                검색 지우기
              </button>
            </div>
          ) : (
            <ul className="list" key={searching ? "search" : brandId} role="list">
              {list.map((e, i) => {
                const isSel = e.id === selectedId;
                const lv = sugarLevel(e.totalG);
                const expanded = isSel && open;
                return (
                  <li
                    key={e.id}
                    ref={(el) => {
                      rowRefs.current[e.id] = el;
                    }}
                    className="item"
                    data-selected={isSel}
                    style={{ ["--i" as string]: Math.min(i, 8) }}
                  >
                    <button
                      type="button"
                      className="row"
                      aria-expanded={expanded}
                      aria-controls={`d-${e.id}`}
                      aria-current={isSel ? "true" : undefined}
                      onClick={() => pickEntry(e)}
                    >
                      <span className="row-main">
                        <span className="row-name">{e.name}</span>
                        <span className="row-sub">
                          {searching && <span>{e.brandName}</span>}
                          {shortSpec(e.spec) && <span>{shortSpec(e.spec)}</span>}
                          {e.zeroKind && <span>{ZERO_LABEL[e.zeroKind]}</span>}
                          {e.grade !== "official" && (
                            <span className="badge" data-grade={e.grade}>
                              {GRADE_LABEL[e.grade]}
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="row-val" data-level={lv}>
                        <span className="row-g">
                          {g1(e.totalG)}
                          <small>g</small>
                        </span>
                        <span className="bar" aria-hidden="true">
                          <i style={{ transform: `scaleX(${Math.min(e.totalG, BAR_MAX_G) / BAR_MAX_G})` }} />
                        </span>
                        <span className="sr-only">{LEVEL_LABEL[lv]}</span>
                      </span>
                    </button>

                    <div className="detail" id={`d-${e.id}`} data-open={expanded} inert={!expanded}>
                      <div className="detail-inner">
                        <dl>
                          <div className={e.kcal === undefined ? "wide" : undefined}>
                            <dt>제공량·온도</dt>
                            <dd>
                              <b>{e.spec}</b>
                            </dd>
                          </div>
                          {e.kcal !== undefined && (
                            <div>
                              <dt>열량</dt>
                              <dd>
                                <b>약 {e.kcal}kcal</b>
                              </dd>
                            </div>
                          )}
                          <div className="wide">
                            <dt>자료</dt>
                            <dd className="src">
                              <span className="badge" data-grade={e.grade}>
                                {GRADE_LABEL[e.grade]}
                              </span>
                              {e.grade === "official" &&
                                (e.sourceUrl ? (
                                  <a href={e.sourceUrl} target="_blank" rel="noopener noreferrer">
                                    원문 보기<span className="sr-only"> (새 창)</span>
                                  </a>
                                ) : (
                                  <span className="nolink">원문 링크 없음</span>
                                ))}
                            </dd>
                          </div>
                          {e.note && (
                            <div className="wide">
                              <dt>비고</dt>
                              <dd>
                                <span>{e.note}</span>
                              </dd>
                            </div>
                          )}
                          <div className="wide">
                            <dt>첨가당</dt>
                            <dd>
                              <b>공개 자료 없음</b>
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <footer className="disclaimer">
            <p>참고용 정보이며 의학적 조언이 아니에요. 대체당이 든 메뉴는 많이 마시면 배가 아프거나 설사를 할 수 있어요.</p>
            <p className="copyright">이 사이트의 디자인·코드·구성을 무단으로 복제·배포·도용하는 것을 금지합니다.</p>
          </footer>
        </div>
      </main>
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
