// 빽다방 조사 보고서(docs/research/paikdabang-sugar-report.md, 조사일 2026-11-10)로 web/src/lib/report-data.ts의 빽다방 행을 통째로 바꾼다.
// 실행: node tools/merge-paiks.mjs   (표의 값을 그대로 옮긴다. 표 행이 리터럴 "\n"으로 이어져 있어 그것도 나눈다)
import fs from "node:fs";

const DATA = "web/src/lib/report-data.ts";
const md = fs.readFileSync("docs/research/paikdabang-sugar-report.md", "utf8");
const src = fs.readFileSync(DATA, "utf8");
const i0 = src.indexOf("export const REPORT_ROWS");
const rows = JSON.parse(src.slice(src.indexOf("= [", i0) + 2).replace(/;\s*$/, ""));
const head = src.slice(0, i0);

const out = [];
for (const block of md.split(/^## /m).slice(1)) {
  const title = block.split("\n")[0].trim();
  if (!["커피", "음료", "빽스치노"].includes(title)) continue;
  const url = (block.match(/\((https:\/\/paikdabang\.com[^)]+)\)/) || [])[1];
  const lines = block.split("\n").flatMap((l) => l.split(/\\n/)).filter((l) => l.trim().startsWith("|"));
  for (const l of lines) {
    const c = l.split("|").slice(1, -1).map((x) => x.trim());
    if (c.length < 3 || c[0] === "메뉴" || /^-+:?$|^:?-+/.test(c[0])) continue;
    let [name, cup, g] = c;
    if (/미표기/.test(cup) && /미표기/.test(g)) continue; // 원액: 수치 없음
    let temp = null;
    const t = name.match(/\s*\(?\b(HOT|ICED)\b\)?\s*$/);
    if (t) { temp = t[1]; name = name.slice(0, t.index).trim(); }
    name = name.replace(/\s+/g, " ");
    const notes = [];
    const ml = (cup.match(/(\d+)\s*m/) || [])[1];
    if (/원문 표기/.test(cup)) notes.push("원문 용량 표기가 '510m'");
    let totalG;
    if (/불검출/.test(g)) { totalG = 0; notes.push("공식 표기 '불검출'(검출 한계 미확인)"); }
    else {
      totalG = Number(g.match(/[\d.]+/)[0]);
      if (/단위 미표기/.test(g)) notes.push("공식 표기에 단위 없음");
    }
    out.push({
      brand: "paiks", category: title, name, spec: `${temp ? temp + ", " : ""}컵 ${ml}ml`, totalG, grade: "official", sourceUrl: url,
      ...(notes.length ? { note: notes.join(", ") } : {}),
    });
  }
}
const seen = new Set();
for (const r of out) { const k = r.name + r.spec; if (seen.has(k)) console.log("중복", k); seen.add(k); }
const kept = rows.filter((r) => r.brand !== "paiks");
const header = head.replace("이후 v3로 일부 갱신)", "이후 v3·빽다방 보고서로 일부 갱신)");
fs.writeFileSync(DATA, header + "export const REPORT_ROWS: ReportRow[] = " + JSON.stringify([...kept, ...out], null, 1) + ";\n");
console.log(`빽다방 ${rows.length - kept.length} → ${out.length}행, 전체 ${kept.length + out.length}`);
