# 🧋 SweetSwap (스윗스왑)

프랜차이즈 카페 음료의 **첨가당을 줄이는 주문 옵션**을 찾아주고, 주문 앱에서 그대로 따라 누를 수 있게 정리해 주는 모바일 웹 서비스입니다.

> 현재 단계: **프론트엔드 프로토타입 (샘플 데이터)** — 실제 브랜드 데이터는 아직 넣지 않았어요.

## 3D 인터랙션
- 유리컵 안 음료 색·층(우유 거품, 드리즐, 얼음)을 메뉴마다 three.js로 렌더링
- 당류를 **각설탕 더미**로 쌓아서 보여주고, 옵션을 바꿔 당이 줄면 덜어낸 각설탕이 민트색으로 바뀌며 날아감
- 메뉴를 바꾸면 컵이 비워지며 한 바퀴 돌고, 새 음료가 채워지면서 각설탕이 다시 떨어짐
- `prefers-reduced-motion` 설정 시 모션 없이 바로 전환, WebGL이 없으면 2D 각설탕으로 대체
- 주소에 `?slowmo=8`을 붙이면 모션을 느리게 재생 (점검용)

## 핵심 기능 (MVP)
- 당류 신호등과 각설탕 환산
- 첨가당 추정치(범위) 표시
- 당을 줄이는 옵션 조합 추천 (Plan A)
- 옵션 시뮬레이터
- 주문 앱 치트시트

## 기술 스택 (예정)
- Frontend: Next.js · TypeScript · Tailwind CSS (PWA)
- Backend: Rust · Axum · SQLx
- DB: PostgreSQL

## 실행
```bash
cd web
npm install
npm run dev     # http://localhost:3000
npm test        # 당류 계산·추천 로직 단위 테스트
npm run build   # 정적 export (web/out)
```

## 폴더 구조
```
web/src/lib/      당류 계산·추천·초성 검색 (프레임워크 무관 순수 함수)
web/src/three/    3D 씬: 컵(Cup), 각설탕 더미(SugarPile), 카메라·조명
web/src/components/  화면 UI, 주문 치트시트 바텀시트
docs/PRD.md       기획서 & 기능명세서
```

## 문서
- [기획서 & 기능명세서](docs/PRD.md)

## 고지
이 서비스의 수치는 공개 영양정보를 바탕으로 한 참고용 추정치이며 의학적 조언이 아닙니다.
