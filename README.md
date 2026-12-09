# 🍷 Interactive Wine Discovery Map (`wine.jaehoseol.com`)

상황·음식(가로축)과 와인 종류·품종·산지(세로축)가 교차하여 한국에서 구매 가능한 와인을 추천하는 양방향 탐색 지도입니다.

## 📁 프로젝트 구조
- `index.html`: 마크업만 (CSP 메타 포함, 인라인 스크립트/스타일 없음)
- `css/styles.css`: 스타일 (모바일 레이아웃 포함)
- `js/` (ES Modules, 빌드 도구 없음)
  - `main.js` 부트스트랩·이벤트 / `render.js` 화면 렌더 / `wires.js` 연결선
  - `state.js` 화면 상태 / `sort.js` 일치 우선 정렬(순수 함수)
  - `store.js` 데이터 로드·저장 (저장 방식 교체 지점) / `schema.js` 허용 값·검증
  - `dom.js` 안전한 DOM 헬퍼 (`innerHTML` 미사용) / `icons.js` / `modal.js`
- `wines.json`: 초보자용(24종) + 애호가용(24종) 와인 데이터

로컬 실행: `python3 -m http.server` 후 http://localhost:8000 (ES Modules 는 `file://` 로 열 수 없습니다)

## ➕ 와인 데이터 추가/수정 방법
1. **웹 UI에서 직접 추가 후 내보내기:**
   - 우측 상단 `+ 와인 추가` 버튼으로 새 와인을 등록한 뒤 `wines.json 다운로드`를 클릭해 기존 `wines.json` 파일에 덮어씁니다.
2. **직접 JSON 편집:**
   - `wines.json` 배열에 동일한 스키마(`level`, `type`, `grape`, `region`, `food`, `mood`, `budget` 등)로 객체를 추가하고 `git push` 하면 자동 배포됩니다.

