# CLAUDE.md — 알고 마시자(구 스윗스왑, SweetSwap) / diet-drink

카페 음료의 **첨가당을 줄이는 주문 옵션**을 추천하고, 주문 앱에서 그대로 따라 누를 수 있게 정리해 주는 모바일 웹. 기획서·기능명세서는 `docs/PRD.md`(기준 문서)이며, 기능 ID(F-01~F-10)와 수용 기준을 따른다.

## 대화·작업 규칙
- 사용자와는 **한국어**로 대화한다. 코드 주석·커밋 메시지도 한국어.
- 사용자는 프론트엔드(React/Next.js/TS) 배경. 백엔드는 Rust(Axum·SQLx)로 확장하는 것이 포트폴리오 목표.

## 기획 원칙 (반드시 지킬 것)
1. **확인되지 않은 수치를 쓰지 않는다.** 영양성분·가격·옵션은 브랜드 공식 자료에서 확인한 값만 넣고 `source_url`, `verified_at`을 함께 저장한다. 그럴듯한 값을 지어내지 말 것.
2. **"액상과당" 대신 "첨가당"**이라는 용어를 쓴다. 영양성분표로 액상과당만 분리할 수 없다.
3. **추정치는 범위로** 보여준다 (`약 n~m g`). 우유 용량이 비공개라 유당 추정에 ±20%를 둔다.
4. **MVP 범위**: 브랜드 1곳, Plan A(옵션 변경) 추천, 시뮬레이터, 주문 치트시트. Plan B(다른 메뉴 조합으로 맛 재현), 맛 싱크로율(%), 자동 크롤링·OCR, WASM 엔진은 **넣지 않는다** (PRD 2.2 참조).
5. 기술은 측정으로 근거를 댈 수 있을 때만 도입한다.
6. 건강 관련 문구는 단정하지 않고, "의학적 조언이 아님" 고지를 유지한다. 대체당 포함 시 복통·설사 주의 문구 노출.

## 현재 상태
- `web/`: Next.js 15 + React 19 + TypeScript + Tailwind v4 + three.js(@react-three/fiber, drei) 프론트엔드 프로토타입.
- **화면 데이터는 조사 보고서**(메가 외: `docs/research/cafe-sugar-report-v2.md`, 메가 149개: `docs/research/mega-nutrition-transcription.md`, 조사일 2026-11-09, 일부 브랜드는 v3 `docs/research/cafe-sugar-report-v3.md` 2026-11-10로, 빽다방은 `docs/research/paikdabang-sugar-report.md`로 통째 교체, 매머드·텐퍼센트·컴포즈·바나프레소·투썸은 `docs/research/other-coffee-v5.md`(일부 전사, 투썸·텐퍼센트는 사용자 제공 이미지라 제3자 등급)로 갱신, 백억커피는 공식 공지 영양성분표 이미지 `docs/research/tenbillion-nutrition-*.png`를 옮긴 155개, 변환은 `tools/merge-*.mjs`) 13개 브랜드 1380개 메뉴. `web/src/lib/report-data.ts`가 표를 그대로 옮긴 값(자동 생성), `report-menus.ts`가 화면용으로 가공한다. 기획·범위·모션·검수 기준은 `docs/PLAN.md`. 수치는 모두 **총당류**이고 **첨가당은 어느 출처에서도 분리 표시되지 않아 값이 없다** — 화면은 "공개 자료 없음"으로 보여준다. 공식(official)이 아닌 행(공공DB/제3자/2차)은 화면에 모두 "비공식"으로 표시하고 원문 링크는 공식 행에만 보여준다(비공식 배지는 누를 곳이 없다).
- 옵션 시뮬레이터·추천·주문 시트(Plan A)는 보고서에 시럽 펌프·우유량·가격이 없어 화면에서 빠져 있다. 로직과 샘플 데이터(`sugar.ts`, `sample-data.ts`)는 테스트용으로 남아 있다.
- 배포: Vercel 프로젝트 `diet-drink`(Root Directory `web`), `main` 푸시 시 자동 배포. https://diet-drink.vercel.app
- 디자인 시스템: `docs/DESIGN.md`.
- **모바일 웹 확인 기준은 iPhone 18 Pro 시리즈 화면**: 18 Pro **402×874**(Apple 사양 2622×1206px÷3), 18 Pro Max **440×956**(공식 값 미확인, 17 Pro Max와 동일 가정). 보조로 SE 375×667, 갤럭시 360×780, 폴더블 344/700, 가로 874×402. 기기별 분기 대신 화면 폭에 따라 연속으로 조절되게 만든다(기준 글자 크기 `clamp(14.5px, 3.98vw, 17px)`).
- **UI/UX 개선 기준**: `docs/research/ui-evaluation-2026-11-10.md`(전문가 휴리스틱 평가). 우선순위는 검색 상태 일치(결과 0개) → 총당류·환산 기준 표시 → 출처·제공량 구조 → 모바일 무대 접기. 이미 사용자가 뺀 문구(출처 등급 안내 버튼 등)는 되돌리기 전에 확인한다.
- 컵 모델은 Blender로 만든 glTF(`web/public/models/cup-ice.glb`·`cup-hot.glb`)이고 생성 스크립트는 `tools/blender/build_cups.py`(`blender -b -P …`). 온도는 출처 `spec`의 HOT 표기를 따르며 핫은 유리 머그+수증기, 아이스는 유리잔+빨대+얼음. 음료·휘핑·소스는 `Cup.tsx`가 그린다.
- **음료 표현은 사전 렌더 이미지 + 데이터 연동 각설탕이 기본**(2026-11-10 결정). 이미지는 `tools/blender/render_drinks.py`(컵·카메라·조명 공통, 제작 지침은 파일 머리말)로 만들어 `web/public/drinks/*.webp`에 두고, 메뉴와의 연결은 `web/src/lib/drink-assets.ts` 한곳에서만 한다(외형 그룹 + HOT/ICE, `READY`에 있는 것만 이미지 사용). 무대는 `components/DrinkStage.tsx`. 2026-11-11 기준 68종으로 1380개 메뉴 전부에 이미지가 연결돼 있다(형태: 퐁크러쉬·프라페·스무디·주스·크림층·펄·아이스크림 컵 + 색). 일부 개별 메뉴(칵테일·화채·아이스크림콘 등)는 가장 가까운 외형에 붙인 근사치다. 연결되지 않는 메뉴가 생기면 기존 3D 컵으로 보인다. 이미지 전환은 연속 선택 기준이다: 첫 진입 1초 등장, 다른 이미지는 제자리 0.24초 교차 페이드, 같은 이미지를 쓰는 메뉴는 모션 없음, 새 이미지는 다 받은 뒤 마지막 선택일 때만 교체(`DrinkStage.tsx`). 음료명·수치는 트윈 없이 즉시 바뀐다. 계획은 `docs/IMPROVEMENT-PLAN.md`.
- 3D 휘핑크림·소스(`web/src/three/whip.ts`, `Cup.tsx`)는 메뉴 **이름 기준 연출**이다(출처에 토핑 정보 없음). 규칙은 `report-menus.ts`의 `WHIP_RE`/`CHOCO_RE`/`CARAMEL_RE`.
- 백엔드(Rust Axum API, PostgreSQL)는 아직 없음. PRD 6~7장 스키마·API 설계를 따른다.

## 폴더 구조
```
docs/PRD.md              기획서 & 기능명세서 (기준 문서)
docs/TECH-SPEC.md        기술·설계 명세서 (현재 구현 기준)
web/src/lib/             순수 함수: 당류 계산(sugar.ts), 추천, 초성 검색, 타입, 샘플 데이터
web/src/three/           3D 씬: Cup(컵·음료·클리핑), SugarPile(각설탕 낙하/이탈), SugarScene(캔버스·조명), anim(이징)
web/src/components/      화면 UI(SweetSwapApp), 훅(reduced motion, 숫자 트윈, WebGL 감지, Wake Lock)
```

## 명령 (web/ 에서)
```bash
npm install
npm run dev            # http://localhost:3000
npm test               # vitest: 신호등 경계값, 첨가당 추정, 추천 규칙, 초성 검색
npx tsc --noEmit       # 타입 체크
npm run build          # 정적 export → web/out
PREVIEW=1 npm run build  # 상대 경로 export (미리보기 배포용)
```

## 3D·모션 구현 메모
- 음료 높이는 컵 테이퍼 때문에 메시 스케일 대신 **월드 좌표 클리핑 평면**으로 자른다 (`gl.localClippingEnabled = true` 필요). 컵이 움직이면 평면 상수를 매 프레임 다시 계산.
- 메뉴 전환: 비우기(0~42%) → 새 음료 색으로 교체 → 채우기, 컵 360° 회전 + 살짝 점프 (1.3초).
- 각설탕: 당류 ÷ 3g, 최대 36개(`MAX_CUBES`, `lib/sugar.ts`). 빠질 때는 색 변화·날아가기 없이 제자리에서 살짝 가라앉으며 작아진다(0.26초). 메뉴 전환 시 전부 빠진 뒤 새로 떨어뜨림.
- `prefers-reduced-motion`이면 모든 모션 즉시 전환. WebGL 미지원이면 2D 각설탕 대체 화면.
- 주소에 `?slowmo=8` 같은 값을 붙이면 모션을 느리게 재생 (점검용, `three/anim.ts`).
- 3D 번들은 `next/dynamic`(ssr:false)으로 분리되어 있음. `three/` 밖에서 three 관련 모듈을 import해 메인 번들에 섞지 말 것 (상수는 `lib/`에 둔다).

## 디자인 토큰 (web/src/app/globals.css)
- 차가운 프로스트 톤 배경(`--ice`), 잉크 네이비 텍스트(`--ink`), 덜어낸 당 = 민트(`--mint`), 신호등 4단계(`--lv-*`).
- 글꼴: 숫자 Bricolage Grotesque, 본문 IBM Plex Sans KR (Google Fonts).
- 색만으로 상태를 전달하지 않는다(라벨 병기). 터치 영역 44px 이상.
