/**
 * 메뉴 → 사전 렌더 음료 이미지 연결. 이 파일 한곳에서만 관리한다.
 * - 외형(색·투명도·층·얼음·토핑)이 비슷하면 같은 이미지를 공유한다. HOT/ICE는 외형이 달라 따로 둔다.
 * - 규칙은 위에서부터 먼저 맞는 것이 이긴다. 특징이 강한 메뉴(전용)를 위에, 넓은 그룹을 아래에 둔다.
 * - 이미지가 아직 없는 그룹은 READY에 없으므로 기존 3D 컵으로 보인다.
 * 이미지 제작: tools/blender/render_drinks.py (컵·카메라·조명·그림자 공통)
 */
export type AssetGroup =
  | "strawberry-latte" | "americano" | "latte" | "choco-latte" | "matcha-latte" | "grain-latte" | "milk-tea"
  | "tea" | "ade-yellow" | "ade-red" | "ade-green" | "ade-blue" | "juice"
  | "smoothie-fruit" | "smoothie-yogurt" | "frappe-coffee" | "frappe-choco" | "frappe-cream" | "shake"
  | "dessert" | "other";

/** 이름(공백 제거)에 대한 규칙. [그룹, 정규식] */
const RULES: Array<[AssetGroup, RegExp]> = [
  ["dessert", /아이스크림(컵|콘)?$|젤라또|아포가토|화채|빙수|파르페|와플|쿠키$|케이크|샌드|크로플/],
  ["shake", /쉐이크|셰이크/],
  ["frappe-choco", /(초코|초콜릿|모카|자바|쿠키|오레오|민트).*(프라페|프라푸치노|퐁크러쉬|빽스치노|할리치노|블렌디드)|(프라페|프라푸치노|퐁크러쉬|빽스치노|할리치노).*(초코|쿠키|오레오)/],
  ["frappe-coffee", /(커피|카라멜|카페|에스프레소|바닐라|토피넛|돌체|흑당|달고나).*(프라페|프라푸치노|퐁크러쉬|빽스치노|할리치노|블렌디드)/],
  ["frappe-cream", /프라페|프라푸치노|퐁크러쉬|빽스치노|할리치노|블렌디드|플랫치노/],
  ["smoothie-yogurt", /요거트|요구르트|라씨/],
  ["smoothie-fruit", /스무디|슬러시|슬러쉬|주스.*(얼음|블렌디드)/],
  // 크림·토핑·펄이 올라가거나 든 메뉴는 공통 이미지로 표현할 수 없다 → 전용 이미지를 만들 때까지 연결하지 않는다
  ["other", /크림|휘핑|아인슈페너|비엔나|콘파냐|버블|펄|타피오카|젤리|쿠키|오레오|플로트|폼|토핑|에스프레소|샷$|도피오|화이트아메리카노|크리미|오트콜드브루|돌체콜드브루|나이트로|토닉|오렌지아메리카노|민트초코|민트모카|(딸기|스트로베리).*밀크티/],
  ["strawberry-latte", /(딸기|스트로베리).*(라떼|라테|우유)/],
  ["matcha-latte", /(말차|녹차|그린티|쑥).*(라떼|라테)/],
  ["other", /말차|녹차|그린티/], // 우유 없는 녹차는 연한 초록의 비치는 차라 라떼 이미지와 다르다
  ["choco-latte", /초코|초콜릿|모카|쇼콜라|코코아|핫초코/],
  ["milk-tea", /밀크티|버블티|타로|흑당|홍차라떼|호지차/],
  ["grain-latte", /고구마|곡물|미숫가루|오곡|토피넛|흑임자|옥수수|밤라떼|구운밤|군밤|꿀밤|단호박|이천쌀|쌀|율무|대추라떼|쌍화라떼/],
  ["ade-blue", /블루.*(에이드|레몬|소다)|소다|블루큐라소/],
  ["ade-green", /(청포도|샤인머스캣|라임|모히또|메론|키위|청귤|매실).*(에이드|소다|스파클링|주스)?/],
  ["ade-red", /(자몽|딸기|체리|석류|복숭아|피치|베리|히비스커스|수박|오렌지|한라봉|아사이|자두|오미자).*(에이드|소다|스파클링|티|차)/],
  ["ade-yellow", /에이드|스파클링|레모네이드|탄산|콤부차/],
  ["juice", /주스|쥬스/],
  ["americano", /아메리카노|리카노|콜드브루(?!.*라떼)|롱블랙|드립|오늘의커피|브루드|헛개|아메리터/],
  ["tea", /티$|차$|tea|얼그레이|캐모마일|페퍼민트|루이보스|자스민|우롱|보이|유자|레몬|자몽|생강|대추|쌍화|아이스티|복숭아/i],
  ["latte", /라떼|라테|카푸치노|플랫화이트|마키아또|마끼아또|브레베|연유|돌체|콘파냐|아인슈페너|비엔나|우유|밀크/],
];

export function assetGroup(name: string): AssetGroup {
  const n = name.replace(/\s+/g, "");
  for (const [g, re] of RULES) if (re.test(n)) return g;
  return "other";
}

/** 온도: 출처 spec의 HOT 표기만 따른다. 블렌디드·디저트는 온도 구분이 없다. */
const NO_TEMP: AssetGroup[] = ["smoothie-fruit", "smoothie-yogurt", "frappe-coffee", "frappe-choco", "frappe-cream", "shake", "dessert", "other", "ade-yellow", "ade-red", "ade-green", "ade-blue", "juice"];
export function assetKey(name: string, spec: string): string {
  const g = assetGroup(name);
  if (NO_TEMP.includes(g)) return g;
  return /HOT/i.test(spec) && !/ICE/i.test(spec) ? `${g}-hot` : `${g}-ice`;
}

/** 제작이 끝난 이미지(web/public/drinks/<파일>.webp). 키 → 파일 이름. 같은 파일을 여러 키가 공유할 수 있다. */
export const READY: Record<string, string> = {
  "strawberry-latte-ice": "strawberry-latte",
  "latte-ice": "latte-ice",
  "latte-hot": "latte-hot",
  "americano-ice": "americano-ice",
  "americano-hot": "americano-hot",
  "tea-ice": "tea-ice",
  "tea-hot": "tea-hot",
  "choco-latte-ice": "choco-latte-ice",
  "choco-latte-hot": "choco-latte-hot",
  "matcha-latte-ice": "matcha-latte-ice",
  "matcha-latte-hot": "matcha-latte-hot",
  "milk-tea-ice": "milk-tea-ice",
  "milk-tea-hot": "milk-tea-hot",
  "grain-latte-ice": "grain-latte-ice",
  "grain-latte-hot": "grain-latte-hot",
  "ade-red": "ade-red",
  "ade-yellow": "ade-yellow",
  "ade-green": "ade-green",
  "ade-blue": "ade-blue",
};

export function drinkImage(name: string, spec: string): string | undefined {
  return READY[assetKey(name, spec)];
}
