// 조사 보고서 v3(docs/research/cafe-sugar-report-v3.md, 조사일 2026-11-10)를 web/src/lib/report-data.ts에 합친다.
// 실행: node tools/merge-report-v3.mjs   (표의 값을 그대로 옮기고, 같은 메뉴·온도가 이미 있으면 새 값으로 바꾼다)
import fs from "node:fs";

const DATA = "web/src/lib/report-data.ts";
const md = fs.readFileSync("docs/research/cafe-sugar-report-v3.md", "utf8");
const src = fs.readFileSync(DATA, "utf8");
const i0 = src.indexOf("export const REPORT_ROWS");
const rows = JSON.parse(src.slice(src.indexOf("= [", i0) + 2).replace(/;\s*$/, ""));
const head = src.slice(0, i0);

const BRAND = { 할리스: "hollys", 매머드커피: "mammoth", 빽다방: "paiks", 투썸플레이스: "twosome", 이디야커피: "ediya", 하이오커피: "hio", 컴포즈커피: "compose", 우지커피: "oozy", 텐퍼센트커피: "tenpercent" };

const link = (s) => (s.match(/\((https?:[^)]+)\)/) || [])[1];
const cells = (line) => line.split("|").slice(1, -1).map((c) => c.trim());
const num = (s) => Number(s.replace(/,/g, ""));
const tempOf = (t) => (/HOT\/ICE/.test(t) ? ["HOT", "ICE"] : /HOT/.test(t) ? ["HOT"] : /ICE/.test(t) ? ["ICE"] : []);

// 섹션별로 나눈다
const sections = md.split(/^## /m).slice(1).map((b) => ({ title: b.split("\n")[0], lines: b.split("\n").filter((l) => l.startsWith("|") && !/^\|[-: |]+\|?$/.test(l)).slice(1) }));
const sec = (re) => sections.find((s) => re.test(s.title));

const out = []; // 새로 들어올 행 (뒤에 오는 행이 앞의 같은 키를 덮는다)

// 1. 공식 자료 (브랜드 | 메뉴 | 온도 | 기준 | 총당류 | 출처)
for (const l of sec(/^1\./).lines) {
  const [b, name1, temp, basis0, g, srcCell] = cells(l);
  // 이디야는 이름 끝의 L/EX가 크기다: "토피넛 라떼 L" + "컵 520ml" → 이름 "토피넛 라떼", 기준 "L 컵 520ml"
  const sz = b === "이디야커피" ? name1.match(/^(.+?)\s+(L|EX)$/) : null;
  const name = sz ? sz[1] : name1;
  const basis = sz ? `${sz[2]} ${basis0}` : basis0;
  const unclear = /불명확/.test(temp);
  const temps = unclear ? [null] : tempOf(temp);
  const basisClean = basis.replace(/^제공량\s*/, "");
  for (const t of temps) {
    out.push({
      brand: BRAND[b], name, spec: `${t ?? "온도 미확인"}, ${basisClean}`, totalG: num(g), grade: "official", sourceUrl: link(srcCell),
      ...(unclear ? { note: "공식 검색 결과에 HOT/ICE 탭이 함께 표시되어 수치가 어느 온도의 값인지 확인하지 못함" } : {}),
    });
  }
}

// 하이오: 구분 | 메뉴 | 온도 | 사이즈(ml) | 총당류
const HIO_URL = "https://hiocoffee.com/sub/notice/view.html?dataSeq=5";
for (const l of sec(/^하이오/).lines) {
  const [cat, name0, temp, size, g] = cells(l);
  const name = cat === "디카페인" ? `디카페인 ${name0}` : name0;
  const ml = size.replace(/각각\s*/, "") + "ml";
  const temps = /표 미기재/.test(temp) ? [null] : tempOf(temp);
  for (const t of temps) {
    out.push({ brand: "hio", category: cat, name, spec: `${t ?? "온도 미기재"}, ${ml}`, totalG: num(g), grade: "official", sourceUrl: HIO_URL, note: "공식 영양정보 이미지 표(2026.10.20 개정)" });
  }
}

// 이디야: "(L) HOT 흑임자 크림 라떼" | 컵용량 | 총당류 | 출처
for (const l of sec(/^이디야/).lines) {
  const [m, ml, g, srcCell] = cells(l);
  const mm = m.match(/^\((L|EX)\)\s*(?:(HOT|ICED)\s+)?(.+)$/);
  out.push({ brand: "ediya", name: mm[3], spec: `${mm[2] ? mm[2] + ", " : ""}${mm[1]} 컵 ${ml}ml`, totalG: num(g), grade: "official", sourceUrl: link(srcCell) });
}

// 2. 공식 원문 미대조 (브랜드 | 메뉴 | 기준 | 총당류 | 자료 및 한계)
for (const l of sec(/^2\./).lines) {
  const [b, menu, basis, g, srcCell] = cells(l);
  if (b === "텐퍼센트커피") continue; // 같은 값(디카페인 텐라떼 295ml 25.25)이 이미 들어 있다
  const m = menu.match(/^(.+?)\s+(HOT|ICE)$/);
  out.push({
    brand: BRAND[b], name: m[1], spec: `${m[2]}, ${basis}`, totalG: num(g), grade: b === "컴포즈커피" ? "thirdparty" : "secondary", sourceUrl: link(srcCell),
    note: b === "컴포즈커피" ? "제3자 목록, 공식 원문 미대조" : "매장 후기, 공식 원문 미대조",
  });
}

// 합치기: 같은 브랜드·이름·온도에서 (새 행이 있으면) 이전의 비공식 값과 같은 크기의 공식 값을 지운다
const norm = (s) => s.replace(/\s+/g, "");
const tempKey = (spec) => (/HOT/i.test(spec) ? "HOT" : /ICE/i.test(spec) ? "ICE" : "?");
const sizeKey = (spec) => (spec.match(/(\d+(?:\.\d+)?)\s*(ml|oz)/i) || []).slice(1).join("").toLowerCase();
const key = (r) => `${r.brand}|${norm(r.name)}|${tempKey(r.spec)}`;
const full = (r) => `${key(r)}|${sizeKey(r.spec)}`;

// 온도가 적힌 같은 메뉴·크기 행이 있으면, 온도가 빠진 행은 버린다 (이디야 플랫치노: 1번 표엔 ICE, 3번 표엔 온도 없음)
const base = (r) => `${r.brand}|${norm(r.name)}|${(r.spec.match(/(L|EX)/) || [""])[0]}|${sizeKey(r.spec)}`;
const withTemp = new Set(out.filter((r) => tempKey(r.spec) !== "?").map(base));
for (let k = out.length - 1; k >= 0; k--) if (tempKey(out[k].spec) === "?" && withTemp.has(base(out[k]))) out.splice(k, 1);

const dedup = new Map();
for (const r of out) dedup.set(full(r), r);
const incoming = [...dedup.values()];
const byKey = new Map();
for (const r of incoming) byKey.set(key(r), r);

let replaced = 0, dropped = 0;
const changes = [];
const kept = [];
for (const r of rows) {
  const same = incoming.find((n) => full(n) === full(r));
  if (same) {
    if (same.totalG !== r.totalG) changes.push(`${r.brand} ${r.name} ${r.spec}: ${r.totalG} → ${same.totalG}`);
    kept.push(same);
    same._used = true;
    replaced++;
    continue;
  }
  const lower = byKey.get(key(r));
  if (lower && r.grade !== "official" && !lower._used) {
    dropped++;
    changes.push(`삭제(같은 메뉴·온도의 공식 값이 새로 들어옴): ${r.brand} ${r.name} ${r.spec} ${r.totalG} [${r.grade}]`);
    continue;
  }
  kept.push(r);
}
const added = incoming.filter((n) => !n._used);
for (const n of added) delete n._used;
for (const n of incoming) delete n._used;
const result = [...kept, ...added];
const header = head.replace("조사일 2026-11-09.", "조사일 2026-11-09, 일부 브랜드는 v3(docs/research/cafe-sugar-report-v3.md, 2026-11-10)로 갱신.").replace("(메가 제외)", "(메가 제외, 이후 v3로 일부 갱신)");
fs.writeFileSync(DATA, header + "export const REPORT_ROWS: ReportRow[] = " + JSON.stringify(result, null, 1) + ";\n");
console.log(`기존 ${rows.length} → ${result.length}행 (교체 ${replaced}, 삭제 ${dropped}, 추가 ${added.length})`);
console.log(changes.join("\n"));
