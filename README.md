# 알고 마시자

카페 음료 한 잔에 든 **총당류**를 큰 숫자와 **각설탕 개수**로 보여주는 모바일 웹입니다.

- 배포: https://diet-drink.vercel.app
- 카페 13곳, 메뉴 1380개 (2026-11-10 기준)

> 예전 이름은 SweetSwap(스윗스왑)이었고, 당을 줄이는 주문 옵션 추천(Plan A)을 목표로 시작했습니다. 공개 자료에 시럽 펌프·우유량·가격이 없어 지금은 **메뉴별 총당류를 정확히 보여주는 것**에 집중합니다.

## 무엇을 보여주나
- **총당류(g)**: 출처 표의 값을 그대로 옮긴 수치
- **각설탕 환산**: 각설탕 1개 = 3g 기준, 화면에는 최대 36개까지 쌓고 넘으면 "36개 이상"으로 표시
- **등급**: 낮음 · 보통 · 높음 · 매우 높음 (색과 글자를 함께 표시)
- **1일 권고 대비 비율**: 50g 기준
- **상세**: 제공량·온도, 열량, 자료(공식/비공식), 비고, 첨가당

### 데이터 원칙
- 확인되지 않은 수치는 넣지 않습니다. 값은 조사 보고서와 공식 영양성분표를 옮긴 것이고, 변환 스크립트(`tools/merge-*.mjs`)로 다시 만들 수 있습니다.
- **첨가당은 어느 출처에서도 따로 공개하지 않아 값이 없습니다.** 화면에는 "공개 자료 없음"으로 표시합니다.
- 브랜드 공식 자료가 아닌 값은 모두 **"비공식"**으로 표시하고 원문 링크를 걸지 않습니다.
- 표에 수치가 없어 0으로 옮긴 값과 "불검출"은 실제 0g과 구분해 표시합니다.

## 음료 이미지
- 음료는 **Blender로 미리 렌더한 이미지**이고, 각설탕과 숫자는 데이터에 따라 바뀝니다.
- 컵·카메라·조명은 모든 음료가 공유하고, 내용물(색·층·얼음·크림·토핑)만 다릅니다. ICE는 유리잔, HOT은 투명한 손잡이 머그입니다.
- 외형이 비슷한 메뉴는 같은 이미지를 공유합니다. 메뉴와 이미지의 연결은 `web/src/lib/drink-assets.ts` 한곳에서 관리합니다.
- 이미지는 메뉴의 **종류를 나타내는 예시**이며 실제 상품 사진이 아닙니다.
- 이미지가 없는 메뉴는 three.js 3D 컵으로 보입니다.

```bash
# 이미지 다시 만들기 (Blender 5.x)
blender -b -P tools/blender/render_drinks.py -- latte-ice,latte-hot web/public/drinks 110
```

## 기술 스택
- Next.js 15 (정적 export) · React 19 · TypeScript · Tailwind CSS v4
- three.js (@react-three/fiber, drei): 이미지가 없는 메뉴의 3D 컵
- Blender (Cycles): 음료·각설탕 사전 렌더
- Vitest · Vercel(`main` 푸시 시 자동 배포)

## 실행
```bash
cd web
npm install
npm run dev          # http://localhost:3000
npm test             # 단위 테스트
npx tsc --noEmit     # 타입 검사
npm run build        # 정적 export → web/out
```

## 폴더 구조
```
web/src/lib/           데이터(report-data.ts, 자동 생성)와 가공(report-menus.ts), 분류, 이미지 연결(drink-assets.ts), 당류 계산
web/src/components/    화면 UI(SweetSwapApp), 사전 렌더 무대(DrinkStage), 훅
web/src/three/         3D 컵·각설탕 (이미지가 없는 메뉴용)
web/public/drinks/     사전 렌더 음료 이미지(WebP)
tools/merge-*.mjs      조사 자료 → 데이터 변환
tools/blender/         컵 모델·음료 이미지 렌더 스크립트
docs/                  기획서(PRD), 계획(PLAN), 기술·설계 명세(TECH-SPEC), 개선 계획, 조사 원본(research)
```

## 문서
- [기획서 & 기능명세서](docs/PRD.md)
- [기술·설계 명세서](docs/TECH-SPEC.md)
- [개선 계획](docs/IMPROVEMENT-PLAN.md)
- [디자인 시스템](docs/DESIGN.md)

## 접근성
- 터치 영역 44px 이상, 상태를 색만으로 구분하지 않음
- `prefers-reduced-motion`이면 모션 없이 전환
- WebGL을 쓸 수 없어도 숫자와 메뉴 탐색은 그대로 동작

## 고지
참고용 정보이며 의학적 조언이 아닙니다. 대체당이 든 메뉴는 많이 마시면 배가 아프거나 설사를 할 수 있습니다.

© 2026 강종호. 이 사이트의 디자인·코드·구성을 무단으로 복제·배포·도용하는 것을 금지합니다.
