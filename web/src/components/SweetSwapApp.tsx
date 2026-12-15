"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { BRANDS, ENTRIES, GRADE_LABEL, RESEARCH_DATE, type DrinkEntry } from "@/lib/report-menus";
import { CONFIG, LEVEL_LABEL, MAX_CUBES } from "@/lib/sugar";
import { DEFAULT_FILTERS, filterMenus, isGlobal, parseFilters, REFERENCE_G, serializeFilters, SORTS, sugarDisplay, type Filters } from "@/lib/catalog";
import { DrinkStage } from "./DrinkStage";
import { useReducedMotion, useWebGLSupport } from "./hooks";

const SugarScene = dynamic(() => import("@/three/SugarScene"), { ssr: false });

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

function Chevron() {
  return (
    <svg className="chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

export function SweetSwapApp() {
  const reduced = useReducedMotion();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [restored, setRestored] = useState(false);
  const [picked, setPicked] = useState<string>();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const rowRef = useRef<HTMLLIElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { brandId, category, query, sort } = filters;
  const searching = !!query.trim();
  const global = isGlobal(filters);
  const brand = BRANDS.find((b) => b.id === brandId)!;
  const list = useMemo(() => filterMenus(filters), [filters]);
  const entry = list.find((e) => e.id === picked) ?? list[0];
  const info = entry && sugarDisplay(entry);

  function update(patch: Partial<Filters>) {
    setFilters((old) => ({ ...old, ...patch }));
    setPicked(undefined);
    setOpen(false);
  }

  function changeQuery(value: string) {
    update({ query: value, withinBrand: !!value.trim() && filters.withinBrand });
  }

  function clearQuery() {
    changeQuery("");
    searchRef.current?.focus();
  }

  useEffect(() => {
    setFilters(parseFilters(window.location.search));
    setRestored(true);
  }, []);
  useEffect(() => {
    if (!restored) return;
    const qs = serializeFilters(filters);
    const { pathname, hash } = window.location;
    window.history.replaceState(window.history.state, "", pathname + (qs ? `?${qs}` : "") + hash);
  }, [filters, restored]);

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

  useEffect(() => {
    if (open) rowRef.current?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  }, [picked, open, reduced]);

  return (
    <div className="app" data-compact={compact || undefined}>
      <a className="skip" href="#menu-list">메뉴 목록으로 건너뛰기</a>
      <header className="topbar">
        <h1 className="wordmark">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 7 12 2l9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10" />
          </svg>
          알고 마시자
        </h1>
        <small className="byline">카페 {BRANDS.length}곳 · 메뉴 {ENTRIES.length.toLocaleString("ko-KR")}개</small>
      </header>
      <main className="layout">
        <section className="hero" ref={heroRef} aria-label="소개">
          <h2 className="hero-title">한 잔에 각설탕 몇 개?</h2>
          <button type="button" className="hero-cta" onClick={startBrowsing}>메뉴 보기 <Chevron /></button>
        </section>

        <section className="stage" aria-label="선택한 음료의 당류"
          data-level={info?.measured ? info.level : undefined}
          data-empty={!entry || undefined}
          style={{ ["--drink" as string]: entry?.look.liquid ?? "transparent" }}>
          <button type="button" className="stage-toggle" aria-expanded={!compact} aria-controls="drink-visual"
            aria-label={compact ? "음료 이미지 펼치기" : "음료 이미지 접기"} onClick={() => setCompact(!compact)}>
            <Chevron />
          </button>
          <div className="stage-canvas" id="drink-visual" aria-hidden="true">
            {entry && restored && (entry.image
              ? <DrinkStage image={entry.image} cubes={info.measured ? info.cubes : 0} menuKey={entry.id} />
              : <UnillustratedDrink entry={entry} cubes={info.measured ? info.cubes : 0} reduced={reduced} />)}
          </div>

          <div className="readout" aria-live="polite" aria-atomic="true">
            {!entry ? <p className="readout-menu">검색 결과가 없어요</p> : (
              <>
                <p className="readout-brand">{entry.brandName}{entry.grade !== "official" && " · 비공식 자료"}</p>
                <p className="readout-menu">{entry.name}</p>
                <p className="readout-kind" aria-hidden="true">총당류</p>
                {info.measured ? (
                  <>
                    <p className="readout-grams">
                      <span className="sr-only">총당류 </span><span className="num">{info.grams}</span><span className="unit">g</span>
                    </p>
                    <p className="readout-meta">
                      <span className="level-chip">{LEVEL_LABEL[info.level]}</span>
                      <span className="cubes-text">각설탕 {info.count}</span>
                    </p>
                  </>
                ) : <p className="readout-unknown"><span className="sr-only">총당류 </span>{info.label}</p>}
              </>
            )}
          </div>

          {entry && <p className="stage-note">
            {info.measured ? (
              <>
                <span className="stage-pct">{REFERENCE_G}g 대비 {info.percent} · 권고량 아님</span>
                <span className="stage-basis">각설탕 1개 = {CONFIG.sugarCubeG}g</span>
              </>
            ) : <span className="stage-basis">정확한 양을 알 수 없어 각설탕으로 환산하지 않아요.</span>}
          </p>}
        </section>

        <div className="panel">
          <div className="controls" id="filters">
            <div className="search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="7" /><path d="m16 16 5 5" />
              </svg>
              <input type="search" aria-label={filters.withinBrand ? `${brand.name}에서 메뉴 검색` : "모든 카페에서 메뉴 검색"} ref={searchRef} value={query}
                onChange={(e) => changeQuery(e.target.value)} placeholder="모든 카페에서 메뉴 검색"
                enterKeyHint="search" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} name="q" />
              {query && (
                <button type="button" className="clear" onClick={clearQuery} aria-label="검색어 지우기">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                    <path d="m4 4 8 8m0-8-8 8" />
                  </svg>
                </button>
              )}
            </div>
            <div className="scope">
              <label className="picker">
                <select aria-label="카페 선택" value={global ? "" : brandId}
                  onChange={(e) => update({ brandId: e.target.value || brandId, withinBrand: searching && !!e.target.value, category: "" })}>
                  {searching && <option value="">모든 카페</option>}
                  {BRANDS.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
                <Chevron />
              </label>
              {!global && (
                <label className="picker">
                  <select aria-label="분류 선택" value={category} onChange={(e) => update({ category: e.target.value })}>
                    <option value="">전체 분류</option>
                    {brand.categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <Chevron />
                </label>
              )}
            </div>
          </div>
          <div className="results-head">
            <h2 className="count" id="menu-list" tabIndex={-1} aria-live="polite">
              {searching ? "검색 결과" : "메뉴 목록"} <strong>{list.length}개</strong>
            </h2>
            <label className="picker order">
              <select aria-label="정렬" value={sort} onChange={(e) => update({ sort: e.target.value as Filters["sort"] })}>
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
              <Chevron />
            </label>
          </div>

          {!entry ? (
            <div className="empty">
              <p>‘{query.trim()}’에 맞는 메뉴가 없어요.</p>
              {!global && <button type="button" className="link-btn" onClick={() => update({ withinBrand: false })}>모든 카페에서 찾기</button>}
              <button type="button" className="link-btn" onClick={clearQuery}>검색 지우기</button>
            </div>
          ) : (
            <ul className="list" role="list">
              {list.map((e) => {
                const selected = e.id === entry.id;
                const expanded = open && selected;
                const value = sugarDisplay(e);
                const spec = shortSpec(e.spec);
                return (
                  <li key={e.id} ref={expanded ? rowRef : undefined} className="item" data-selected={selected}>
                    <button type="button" className="row" aria-expanded={expanded}
                      aria-controls={`d-${e.id}`} aria-current={selected || undefined}
                      onClick={() => { setPicked(e.id); setOpen(!expanded); }}>
                      <span className="row-main">
                        <span className="row-name">{e.name}</span>
                        <span className="row-sub">
                          {global && <span>{e.brandName}</span>}
                          {spec && <span>{spec}</span>}
                          {e.grade !== "official" && <span className="badge" data-grade={e.grade}>{GRADE_LABEL[e.grade]}</span>}
                        </span>
                      </span>
                      {value.measured ? (
                        <span className="row-val" data-level={value.level}>
                          <span className="row-g">{value.grams}<small>g</small></span>
                          <span className="bar" aria-hidden="true"><i style={{ transform: `scaleX(${value.bar})` }} /></span>
                          <span className="sr-only">{LEVEL_LABEL[value.level]}</span>
                        </span>
                      ) : <span className="unknown">{value.label}</span>}
                      <Chevron />
                    </button>
                    <div className="detail" id={`d-${e.id}`} data-open={expanded} inert={!expanded}>
                      <div className="detail-inner">
                        {expanded && <MenuDetails entry={e} />}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          <footer className="disclaimer">
            <p>참고용 정보이며 의학적 조언이 아니에요. 대체당이 든 메뉴는 많이 마시면 배가 아프거나 설사를 할 수 있어요.</p>
            <p>자료 취합: {RESEARCH_DATE} · 매장과 시기에 따라 다를 수 있어요. 이미지는 음료 종류를 보여 주는 예시예요.</p>
            <p className="copyright">© 2026 강종호. 이 사이트의 디자인·코드·구성을 무단으로 복제·배포·도용하는 것을 금지합니다.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

function MenuDetails({ entry: e }: { entry: DrinkEntry }) {
  return (
    <dl>
      <div className={e.kcal === undefined ? "wide" : undefined}>
        <dt>제공량·온도</dt><dd><b>{e.spec}</b></dd>
      </div>
      {e.kcal !== undefined && <div><dt>열량</dt><dd><b>약 {e.kcal}kcal</b></dd></div>}
      <div className="wide">
        <dt>자료 · {RESEARCH_DATE} 취합</dt>
        <dd className="src">
          <span className="badge" data-grade={e.grade}>{GRADE_LABEL[e.grade]}</span>
          {e.grade === "official" && (e.sourceUrl ? (
            <a href={e.sourceUrl} target="_blank" rel="noopener noreferrer">
              원문 보기<span className="sr-only"> (새 창)</span>
            </a>
          ) : <span className="nolink">원문 링크 없음</span>)}
        </dd>
        {e.note && <dd>{e.note}</dd>}
      </div>
      <div className="wide">
        <dt>총당류 기준</dt>
        <dd>첨가당은 별도 자료가 없어요. {REFERENCE_G}g은 비교용 수치이며 하루 권고량이 아니에요.</dd>
        <dd>앱 내 구간: {CONFIG.levels.mid}g 미만 낮음 · {CONFIG.levels.mid}g부터 보통 · {CONFIG.levels.high}g부터 높음 · {CONFIG.levels.veryHigh}g부터 매우 높음</dd>
      </div>
    </dl>
  );
}

function UnillustratedDrink({ entry, cubes, reduced }: { entry: DrinkEntry; cubes: number; reduced: boolean }) {
  const webgl = useWebGLSupport();
  return webgl ? (
    <SugarScene look={entry.look} menuKey={entry.id} cubes={cubes} pulseKey={0} reducedMotion={reduced} />
  ) : <FallbackCubes count={cubes} />;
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
