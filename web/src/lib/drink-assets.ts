/**
 * 메뉴 → 사전 렌더 음료 이미지 연결. 이 파일 한곳에서만 관리한다.
 * - 외형(색·투명도·층·얼음·토핑)이 비슷하면 같은 이미지를 공유한다. HOT/ICE는 외형이 달라 따로 둔다.
 * - 먼저 "형태"(퐁크러쉬·프라페·스무디·주스·크림층·펄)를 보고, 그 안에서 "색"으로 이미지를 고른다.
 *   형태가 없으면 아래 RULES(위에서부터 먼저 맞는 것)로 그룹을 정한다.
 * - 맞는 이미지가 없으면(READY에 없으면) undefined → 기존 3D 컵으로 보인다.
 * 이미지 제작: tools/blender/render_drinks.py (컵·카메라·조명·그림자 공통)
 */

type Color = "blue" | "cookie" | "mint" | "brown" | "purple" | "green" | "pink" | "red" | "orange" | "yellow" | "beige" | "white";

/** 이름에서 음료 색 계열을 정한다 (위에서부터 먼저 맞는 것) */
const COLORS: Array<[Color, RegExp]> = [
  ["pink", /딸기바나나|딸바|(딸기|스트로베리).*(쿠키|요거|요구|밀크|우유|피치)/],
  ["blue", /캔디소다|블루(?!베리)|소다/],
  ["cookie", /쿠키|오레오|쿠앤크|크런치|쿠키앤/],
  ["mint", /민트/],
  ["brown", /초코|초콜릿|모카|자바|까망|블랙벨벳|쇼콜라/],
  ["purple", /블루베리|포도(?!.*청)|아사이|복분자|오디|타로|자색/],
  ["green", /녹차|말차|그린티|키위|청포도|샤인|라임|아보카도|피스타치오|매실|쑥|메론|멜론/],
  ["red", /딸기|스트로베리|수박|토마토|자두|체리|석류|베리|히비스커스/],
  ["orange", /자몽|귤|한라봉|오렌지|복숭아|피치|당근|패션|살구|감/],
  ["yellow", /망고|바나나|파인|유자|레몬|골드|사과|애플|배(?!리)|리치|옥수수|단호박/],
  ["beige", /커피|에스프레소|카라멜|카페|토피넛|곡물|고구마|미숫|밤|원조|피넛|팥|밀크티|흑임자|흑당|돌체|달고나|누룽지|인절미/],
];
function colorOf(n: string): Color {
  for (const [c, re] of COLORS) if (re.test(n)) return c;
  return "white";
}

const BLENDED = /프라페|프라푸치노|빽스치노|플랫치노|할리치노|퐁크러쉬|스무디|요거트|요구르트|라씨|블렌디드|쉐이크|셰이크|슬러시|슬러쉬/;

/** 형태가 뚜렷한 음료: 형태 + 색으로 키를 만든다. 해당 없으면 null */
function formKey(n: string, hot: boolean): string | null {
  const t = hot ? "hot" : "ice";
  const c = colorOf(n);
  if (/아포가토|퐁당치노/.test(n)) return "affogato"; // 컵에 담은 아이스크림 + 커피
  if (/아이스크림(컵|콘)$|블러썸아이스크림|소프트$/.test(n)) return "softserve-cup";
  if (/젤라또/.test(n)) return c === "green" ? "cream-matcha-ice" : "scoop-latte-ice";
  if (/화채/.test(n)) return /우유/.test(n) ? "juice-pink" : "ade-red";
  if (/빙수|파르페/.test(n)) return "dessert"; // 전용 이미지가 필요한 메뉴
  if (/아이스크림|플로트/.test(n)) return c === "brown" || c === "cookie" ? "scoop-choco-ice" : "scoop-latte-ice"; // 스쿱이 올라간 음료
  if (/에스프레소|도피오|더블샷/.test(n) && !BLENDED.test(n) && !/콘파나|콘파냐/.test(n)) return "espresso-hot";
  if (/콕|콜라/.test(n)) return "cola-ice";
  if (/식혜/.test(n)) return "juice-white";
  if (/뱅쇼|수정과|히비스커스$/.test(n)) return `tea-red-${t}`;
  if (/퐁크러쉬/.test(n)) return c === "brown" ? "pong-brown" : c === "red" || c === "pink" ? "pong-pink" : "pong-beige";
  if (/프라페|프라푸치노|빽스치노|플랫치노|할리치노/.test(n)) {
    const m: Partial<Record<Color, string>> = {
      brown: "frappe-choco", cookie: "frappe-cookie", mint: "frappe-mint", green: "frappe-green", pink: "frappe-pink", red: "frappe-pink",
      beige: "frappe-coffee", yellow: "frappe-yellow", orange: "frappe-yellow", white: "frappe-white",
    };
    return m[c] ?? "frappe-white";
  }
  if (/스무디|요거트|요구르트|라씨|블렌디드|쉐이크|셰이크|슬러시|슬러쉬/.test(n)) {
    const m: Record<Color, string> = {
      blue: "smoothie-blue", white: "smoothie-white", yellow: "smoothie-yellow", orange: "smoothie-orange", red: "smoothie-red", pink: "smoothie-red",
      purple: "smoothie-purple", green: "smoothie-green", mint: "smoothie-green", brown: "smoothie-brown", cookie: "smoothie-brown", beige: "smoothie-beige",
    };
    return m[c];
  }
  if (/주스|쥬스/.test(n)) {
    const m: Partial<Record<Color, string>> = { red: "juice-red", pink: "juice-pink", yellow: "juice-yellow", orange: "juice-orange", purple: "juice-purple", green: "juice-green" };
    return m[c] ?? "juice-white";
  }
  if (/버블|펄|버블린|타피오카/.test(n)) return c === "green" ? "bubble-green" : c === "red" || c === "pink" ? "bubble-pink" : "bubble-milk-tea";
  if (/민트초코|민트모카/.test(n)) return `mint-latte-${t}`;
  if (/크림|슈페너|콘파나|콘파냐|에어폼|휘핑/.test(n)) {
    if (c === "brown" || c === "cookie") return `cream-choco-${t}`;
    if (c === "green") return "cream-matcha-ice";
    return /아메리카노|콜드브루|슈페너|콘파나|콘파냐|커피$/.test(n) ? `einspanner-${t}` : `cream-latte-${t}`;
  }
  if (/(녹차|그린티)$/.test(n)) return `tea-green-${t}`; // 우유 없는 녹차: 연한 초록의 비치는 차
  return null;
}

/** 그 밖의 음료. [그룹, 정규식] — 온도(-ice/-hot)를 붙여 쓴다. 에이드만 온도 구분이 없다 */
const RULES: Array<[string, RegExp]> = [
  // 개별 메뉴: 가장 가까운 외형에 붙인다(정확한 재현은 아님)
  ["ade-red", /코스모폴리탄/],
  ["ade-yellow", /하이볼|슈퍼드링크|애사비|콜리치/],
  ["latte", /데이앤나잇/],
  ["juice-pink", /(딸기|스트로베리).*밀크티/],
  ["strawberry-latte", /(딸기|스트로베리).*(라떼|라테|우유)/],
  ["matcha-latte", /(말차|녹차|그린티|쑥).*(라떼|라테)/],
  ["choco-latte", /초코|초콜릿|모카|쇼콜라|코코아|핫초코/],
  ["milk-tea", /밀크티|타로|흑당|홍차라떼|호지차/],
  ["grain-latte", /고구마|곡물|미숫가루|오곡|토피넛|흑임자|옥수수|밤라떼|구운밤|군밤|꿀밤|단호박|이천쌀|쌀|율무|대추라떼|쌍화라떼/],
  ["ade-blue", /블루.*(에이드|레몬|소다)|소다|블루큐라소/],
  ["ade-green", /(청포도|샤인머스캣|라임|모히또|메론|키위|청귤|매실).*(에이드|소다|스파클링)?/],
  ["ade-red", /(자몽|딸기|체리|석류|복숭아|피치|베리|히비스커스|수박|오렌지|한라봉|아사이|자두|오미자).*(에이드|소다|스파클링|티|차)|히비스커스/],
  ["ade-yellow", /에이드|스파클링|레모네이드|탄산|콤부차/],
  ["latte", /화이트아메리카노|크리미|오트콜드브루|돌체콜드브루|콜드브루.*라떼/], // 우유가 든 커피
  ["americano", /아메리카노|리카노|레모니카노|토닉|나이트로|콜드브루|롱블랙|드립|오늘의커피|브루드|헛개|아메리터|에어로카노/],
  ["tea", /티$|차$|tea|얼그레이|캐모마일|카모마일|페퍼민트|민트$|루이보스|자스민|우롱|보이|유자|레몬|자몽|생강|대추|쌍화|아이스티|복숭아|아샷추|아망추|브렉퍼스트|블랙퍼스트/i],
  ["latte", /라떼|라테|카푸치노|플랫화이트|마키아또|마끼아또|마키아토|브레베|연유|돌체|우유|밀크|커피$|딜라이트|화이트카페|에그노그/], // "…커피"로 끝나는 달달한 우유 커피 포함
];
const NO_TEMP = /^(ade|juice)-/;

/** 메뉴의 외형 키. 온도는 출처 spec의 HOT 표기만 따른다 */
export function assetKey(name: string, spec: string): string {
  const n = name.replace(/\s+/g, "");
  const hot = /HOT/i.test(spec) && !/ICE/i.test(spec);
  const f = formKey(n, hot && !BLENDED.test(n));
  if (f) return f;
  for (const [g, re] of RULES) {
    if (!re.test(n)) continue;
    if (g === "other") return "other";
    return NO_TEMP.test(g) ? g : `${g}-${hot ? "hot" : "ice"}`;
  }
  return "other";
}

/** 제작이 끝난 이미지(web/public/drinks/<이름>.webp). 키 → 파일 이름. 같은 파일을 여러 키가 공유할 수 있다 */
const FILES = [
  "latte-ice", "latte-hot", "americano-ice", "americano-hot", "tea-ice", "tea-hot", "tea-green-ice", "tea-green-hot",
  "choco-latte-ice", "choco-latte-hot", "matcha-latte-ice", "matcha-latte-hot", "milk-tea-ice", "milk-tea-hot",
  "grain-latte-ice", "grain-latte-hot", "mint-latte-ice", "mint-latte-hot",
  "ade-red", "ade-yellow", "ade-green", "ade-blue",
  "smoothie-white", "smoothie-yellow", "smoothie-orange", "smoothie-red", "smoothie-purple", "smoothie-green", "smoothie-brown", "smoothie-beige",
  "frappe-choco", "frappe-coffee", "frappe-green", "frappe-mint", "frappe-cookie", "frappe-pink", "frappe-white", "frappe-yellow",
  "pong-beige", "pong-pink", "pong-brown",
  "juice-red", "juice-pink", "juice-yellow", "juice-orange", "juice-purple", "juice-green",
  "cream-latte-ice", "cream-latte-hot", "einspanner-ice", "einspanner-hot", "bubble-milk-tea",
  "cream-choco-ice", "cream-choco-hot", "cream-matcha-ice", "bubble-green", "bubble-pink",
  "scoop-latte-ice", "scoop-choco-ice", "softserve-cup", "affogato", "smoothie-blue", "espresso-hot", "cola-ice", "juice-white", "tea-red-ice", "tea-red-hot",
];
export const READY: Record<string, string> = {
  ...Object.fromEntries(FILES.map((f) => [f, f])),
  "strawberry-latte-ice": "strawberry-latte",
};

export function drinkImage(name: string, spec: string): string | undefined {
  return READY[assetKey(name, spec)];
}
