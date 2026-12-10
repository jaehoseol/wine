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
와인은 **`wines.json` 을 커밋하는 방식으로만** 추가합니다. (브라우저에서 추가하는 UI는 없습니다)

1. `wines.json` 배열 **끝에** 동일한 스키마의 객체를 추가합니다.
   (`id`, `level`, `name`, `en`, `type`, `grape`, `region`, `food`, `mood`, `budget`, `price`, `note`, `where`)
   - `type` / `food` / `mood` / `budget` / `level` 은 `js/schema.js` 의 허용 값만 쓸 수 있습니다.
   - id 는 초보자용 `b<번호>`, 애호가용 `e<번호>` 로 이어서 붙입니다.
2. 검증: `node scripts/validate-wines.mjs --against origin/main`
   (스키마, 이름/영문명 중복, "기존 항목 불변 + 끝에 1종 추가" 를 확인합니다)
3. `main` 에 머지되면 Vercel 이 자동 배포합니다.

### 주간 자동 추가
Claude Code 스케줄 작업이 매주 수요일 저녁에 와인 1종을 조사해 PR 을 만들고, 위 검증을 통과하면 자동 머지합니다.
문제가 있는 와인이 들어가면 해당 머지 커밋을 revert 하면 됩니다.
