// other coffee V5(docs/research/other-coffee-v5.md, 2026-11-10)의 수치를 web/src/lib/report-data.ts에 합친다.
// 매머드·텐퍼센트·컴포즈·바나프레소·투썸·백억커피. 같은 브랜드·메뉴·온도의 기존 행은 새 값으로 바꾸고, 나머지 기존 행은 둔다.
// 실행: node tools/merge-other-v5.mjs
import fs from "node:fs";

const DATA = "web/src/lib/report-data.ts";
const md = fs.readFileSync("docs/research/other-coffee-v5.md", "utf8").replace(/\r/g, "");
const src = fs.readFileSync(DATA, "utf8");
const i0 = src.search(/const ROWS_0|export const REPORT_ROWS/);
// 행은 300개씩 나눈 배열(ROWS_n)로 저장한다. 한 번에 너무 크면 TS가 유니온 타입을 감당하지 못한다.
const rows = [...src.slice(i0).matchAll(/const ROWS_\d+: ReportRow\[\] = (\[[\s\S]*?\n\]);/g)].flatMap((m) => JSON.parse(m[1]));
if (!rows.length) { // 이전 형식(단일 배열)
  rows.push(...JSON.parse(src.slice(src.indexOf("= [", i0) + 2).replace(/\s*(as unknown as ReportRow\[\])?;\s*$/, "")));
}
let head = src.slice(0, i0);

const cells = (l) => l.split("|").slice(1, -1).map((c) => c.trim());
const isSep = (l) => /^\|[-:| ]+\|?$/.test(l);
// 제목(## / ###)별 표 행
const sections = [];
let cur = null;
for (const l of md.split("\n")) {
  const h = l.match(/^(#{2,3}) (.+)/);
  if (h) { cur = { level: h[1].length, title: h[2].trim(), rows: [], text: "" }; sections.push(cur); continue; }
  if (!cur) continue;
  if (l.startsWith("|") && !isSep(l)) cur.rows.push(cells(l));
  else cur.text += l + "\n";
}
for (const s of sections) s.rows = s.rows.slice(1); // 표 머리줄 제외
const sec = (t) => sections.find((s) => s.title === t);

const out = [];
const N = (s) => Number(String(s).replace(/,/g, ""));
const push = (r) => out.push(r);

// ---- 매머드 (공식 공지 일부 전사). 컵: M은 HOT 16oz·ICE 22oz, S는 12·14, L은 22·32
const OZ = { M: { HOT: 16, ICE: 22 }, S: { HOT: 12, ICE: 14 }, L: { HOT: 22, ICE: 32 } };
const MM_URL = "https://mmthcoffee.com/sub/notice/view.html?noticeSeq=129";
for (const [name, size, hot, ice] of sec("매머드커피").rows) {
  for (const [t, v] of [["HOT", hot], ["ICE", ice]]) {
    if (v === "—") continue;
    push({
      brand: "mammoth", name, spec: `${t}, ${OZ[size][t]}oz`, totalG: N(v), grade: "official", sourceUrl: MM_URL,
      note: "공식 영양성분표 2026.10.08 일부 전사" + (name === "바닐라 라떼" && t === "ICE" ? ", 개별 메뉴 페이지는 ICE 22oz 33.56g로 다르게 표기" : ""),
    });
  }
}

// ---- 텐퍼센트 (사용자 제공 이미지, 2025.11 개정으로 보임)
const TEN_NOTE = "사용자 제공 이미지 전사(2025년 11월 개정으로 보임), 게시 출처·현재 유효성 미확인";
for (const [name, temp, g] of sec("텐퍼센트커피").rows) {
  const t = temp.startsWith("HOT") ? "HOT" : temp.startsWith("ICE") ? "ICE" : null;
  const ml = temp.match(/(\d+)ml/)?.[1] ?? (t === "HOT" ? "384" : t === "ICE" ? "473" : null);
  const spec = [t, ml ? `${ml}ml` : null].filter(Boolean).join(", ") || "온도·제공량 미표기";
  push({ brand: "tenpercent", name, spec, totalG: N(g), grade: "thirdparty", note: TEN_NOTE });
}

// ---- 컴포즈 (공식 공지 PDF 일부 전사)
const CP_URL = "https://composecoffee.com/notice/112590";
for (const [name, temp, ml, g] of sec("컴포즈커피").rows) {
  const t = temp === "HOT" || temp === "ICE" ? temp : null;
  push({ brand: "compose", name, spec: `${t ? t + ", " : ""}${ml}ml`, totalG: N(g), grade: "official", sourceUrl: CP_URL, note: "공식 공지 PDF 일부 전사(정수 표기)" });
}

// ---- 바나프레소 (공식 메뉴 상세 일부)
for (const [name, temp, ml, g] of sec("바나프레소").rows) {
  push({
    brand: "banapresso", name, spec: `${temp}, ${ml}`, totalG: N(g), grade: "official",
    sourceUrl: name === "카페라떼" ? "https://banapresso.com/menu?m=9" : "https://banapresso.com/menu",
    note: "공식 메뉴 상세 일부 확인",
  });
}

// ---- 백억커피
for (const [name, temp, ml, g] of sec("백억커피").rows) {
  push({ brand: "tenbillion", name, spec: `${temp === "HOT" ? "HOT" : "ICE"}, ${ml}`, totalG: N(g), grade: "official", sourceUrl: "https://10billioncoffee.co.kr/menu", note: "공식 메뉴 상세, 카페라떼만 확인" });
}

// ---- 투썸 (사용자 제공 이미지, 2024.03.01 개정). 일반 음료 용량: HOT R355·L473, ICE R414·L473·M591
const TS_NOTE = "사용자 제공 이미지 전사(개정 2024.03.01), 공식 게시 원문·현재 판매 여부 미확인";
const ML = { HOT: { R: 355, L: 473 }, ICE: { R: 414, L: 473, M: 591 } };
const tsRow = (category, name0, temp, size, v) => {
  if (v === "—" || /판독/.test(v)) return;
  const name = name0.replace(/^아이스\s+/, "");
  const ml = temp && size && ML[temp][size];
  const spec = [temp, size && (ml ? `${size} ${ml}ml` : size)].filter(Boolean).join(", ") || "원사이즈";
  const zero = v === "불검출";
  push({ brand: "twosome", category, name, spec, totalG: zero ? 0 : N(v), grade: "thirdparty", note: TS_NOTE + (zero ? ", 원문 '불검출'" : "") });
};
const TS = [
  ["커피 HOT", () => "HOT"],
  ["커피 ICE 및 콜드브루", () => "ICE"],
  ["차 및 과일차", (n) => (/^아이스/.test(n) ? "ICE" : "HOT")],
  ["티 라떼·주스·아이스크림", (n) => (/^아이스/.test(n) ? "ICE" : /주스|아이스크림|아포가토/.test(n) ? null : "HOT")],
  ["아이스 블렌디드·에이드·기타", (n) => (/^아이스/.test(n) ? "ICE" : /프라페|쉐이크|에이드|드링크/.test(n) ? "ICE" : "HOT")],
  ["시즌 메뉴", (n) => (/^아이스/.test(n) || /프라페/.test(n) ? "ICE" : /뱅쇼|에그노그|자스민 시트러스/.test(n) ? "HOT" : null)],
];
for (const [title, tempOf] of TS) {
  const s = sec(title);
  const hasM = s.rows[0].length >= 4 && s === s; // 열 구성은 머리줄이 아니라 열 수로 판단하기 어려워 아래서 따로 처리
  const headerCols = md.split(`### ${title}\n`)[1].split("\n").find((l) => l.startsWith("|")).split("|").slice(1, -1).map((c) => c.trim());
  for (const r of s.rows) {
    const name = r[0];
    let temp = tempOf(name);
    if (title === "커피 ICE 및 콜드브루") temp = "ICE";
    headerCols.forEach((col, idx) => {
      if (idx === 0) return;
      const v = r[idx];
      if (col.startsWith("별도 사이즈")) {
        if (v === "—") return;
        // "SHORT 7g", "ONE SIZE 19g", "싱글 0g·더블 0g"
        for (const part of v.split("·")) {
          const m = part.trim().match(/^(.+?)\s*(\d+(?:\.\d+)?)g$/);
          if (m) tsRow(title, name, temp, m[1].trim(), m[2]);
        }
      } else {
        const size = col[0]; // R / L / M
        tsRow(title, name, temp, size, v);
      }
    });
  }
}

// ---- 합치기
const norm = (s) => s.replace(/\s+/g, "").replace(/^아이스/, "");
const tempKey = (spec) => (/HOT/i.test(spec) ? "HOT" : /ICE/i.test(spec) ? "ICE" : "?");
const key = (r) => `${r.brand}|${norm(r.name)}|${tempKey(r.spec)}`;
const full = (r) => `${key(r)}|${r.spec}`;
const dd = new Map();
for (const r of out) dd.set(full(r), r);
const incoming = [...dd.values()];
const keys = new Set(incoming.map(key));
const names = new Set(incoming.map((r) => `${r.brand}|${norm(r.name)}`));
let replaced = 0;
const kept = rows.filter((r) => {
  if (keys.has(key(r)) || (tempKey(r.spec) === "?" && names.has(`${r.brand}|${norm(r.name)}`))) { replaced++; return false; }
  return true;
});
// 새 브랜드
const brandsLine = head.match(/export const REPORT_BRANDS = (\[.*\]) as const;/);
if (brandsLine && !brandsLine[1].includes('"tenbillion"')) {
  head = head.replace(brandsLine[1], brandsLine[1].replace(/\]$/, ',{"id":"tenbillion","name":"백억커피"}]'));
}
head = head.replace("2026-11-10)로 갱신.", "2026-11-10), 빽다방 보고서, other coffee V5(docs/research/other-coffee-v5.md)로 갱신.");
const all = [...kept, ...incoming];
let body = "";
const names2 = [];
for (let k = 0; k * 300 < all.length; k++) {
  body += `const ROWS_${k}: ReportRow[] = ${JSON.stringify(all.slice(k * 300, (k + 1) * 300), null, 1)};
`;
  names2.push(`...ROWS_${k}`);
}
fs.writeFileSync(DATA, head + body + `export const REPORT_ROWS: ReportRow[] = [${names2.join(", ")}];
`);
const by = {};
for (const r of incoming) by[r.brand] = (by[r.brand] || 0) + 1;
console.log(`기존 ${rows.length}에서 ${replaced}행 교체/삭제, 새로 ${incoming.length}행 → 전체 ${kept.length + incoming.length}`, by);
