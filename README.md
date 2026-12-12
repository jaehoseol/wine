# 🍷 Interactive Wine Discovery Map (`wine.jaehoseol.com`)

상황·음식(가로축)과 와인 종류·품종·산지(세로축)가 교차하여 한국에서 구매 가능한 와인을 추천하는 양방향 탐색 지도입니다.

## 📁 프로젝트 구조
- `index.html`: 마크업만 (CSP 메타 포함, 인라인 스크립트/스타일 없음)
- `css/styles.css`: 스타일 (모바일 레이아웃 포함)
- `js/` (ES Modules, 빌드 도구 없음)
  - `main.js` 부트스트랩·이벤트 / `render.js` 화면 렌더 / `wires.js` 연결선
  - `state.js` 화면 상태 / `sort.js` 일치 우선 정렬(순수 함수)
  - `store.js` 데이터 로드·저장 (저장 방식 교체 지점) / `schema.js` 허용 값·검증
  - `dom.js` 안전한 DOM 헬퍼 (`innerHTML` 미사용) / `icons.js`
- `wines.json`: 사이트에 표시되는 와인 데이터 (초보자용 `b*`, 애호가용 `e*`)
- `data/`: 가격·판매처 검증용 자료 (사이트가 읽지 않음, 아래 "검증 자료" 참고)
- `scripts/validate-wines.mjs`: `wines.json` 검증

로컬 실행: `python3 -m http.server` 후 http://localhost:8000 (ES Modules 는 `file://` 로 열 수 없습니다)

## ➕ 와인 데이터 추가/수정 방법
와인은 **`wines.json` 을 커밋하는 방식으로만** 추가합니다. (브라우저에서 추가하는 UI는 없습니다)

1. `wines.json` 배열 **끝에** 동일한 스키마의 객체를 추가합니다.
   (`id`, `level`, `name`, `en`, `type`, `grape`, `region`, `food`, `mood`, `budget`, `price`, `note`, `where`, `sources`)
   - `type` / `food` / `mood` / `budget` / `level` 은 `js/schema.js` 의 허용 값만 쓸 수 있습니다.
   - id 는 초보자용 `b<번호>`, 애호가용 `e<번호>` 로 이어서 붙입니다.
   - `price` 는 **직접 확인한 값 그대로** 적습니다. 값이 하나면 `69,900원`, 여럿이면 확인된 최저~최고(`26,800~29,900원`)이고, 여유를 붙인 범위는 만들지 않습니다.
   - `where` 는 확인된 판매 체인만 적습니다. 확인된 곳이 없으면 비워 두면 카드에 표시되지 않습니다.
     데일리샷 상품 페이지에서만 확인되고 대표 판매처가 개별 매장이면 `데일리샷` 으로 적습니다.
   - `sources` 는 가격·판매처를 **직접 열어서 확인한 상품 페이지**입니다. `[{"name": "데일리샷", "url": "https://dailyshot.co/m/item/5716"}]` 형식이고,
     카드 아래에 링크로 표시됩니다. 허용 이름·호스트는 `데일리샷`(dailyshot.co), `wine21`(www.wine21.com), `도토리와인`(idataground.com)이며 https 만 됩니다.
     새로 추가하는 와인은 1개 이상 필요하고, 최대 4개입니다.
2. 검증: `node scripts/validate-wines.mjs --against origin/main`
   (스키마, 이름/영문명 중복, "기존 항목 불변 + 끝에 1종 추가" 를 확인합니다)
3. `main` 에 머지되면 Vercel 이 자동 배포합니다.

### 자동 추가
Claude Code 스케줄 작업이 매일 저녁(KST)에 와인 1종을 조사해 PR 을 만들고, 위 검증을 통과하면 자동 머지합니다.
문제가 있는 와인이 들어가면 해당 머지 커밋을 revert 하면 됩니다.

## 🔎 검증 자료 (`data/`)
사이트 동작에는 쓰이지 않고, 가격·판매처를 검증하고 후보를 찾을 때만 씁니다.

- `data/price-evidence.json`: `wines.json` 의 가격·판매처를 검증할 때 **직접 열어서 확인한** 값.
  - `dailyshot`: 데일리샷 상품 번호와 대표 판매처 1곳의 가격 (정가/할인가 구분)
  - `idataground`: 도토리와인 상품 번호와 평균·최저·최고가, 최근 12개월 등록 행(확인일·판매처·가격)
  - 사이트에 보이는 출처 링크(`sources`)는 이 근거에서 만든 것입니다. 새로 자동 추가되는 와인의 출처는 이 파일이 아니라 `wines.json` 의 `sources` 와 PR 본문에 남습니다.
  - 판매처(`where`)는 최근 12개월 행에 나온 체인만 근거로 인정합니다. 근거가 없으면 비워 두며, 비어 있으면 카드에 판매처가 표시되지 않습니다.
- `data/idataground-index.json`: [도토리와인](https://idataground.com) 상품 번호와 **상품명만** 모은 색인(가격 없음).
  자동 작업이 상품 페이지(`https://idataground.com/wine/<번호>`)를 바로 찾는 데 씁니다.
  도토리와인의 가격은 사용자 등록값이므로 이 저장소에 복제하지 않고, 필요할 때 상품 페이지를 직접 확인합니다.
  색인은 한 번에 훑어 만든 것이라 이후에 등록된 상품은 빠져 있을 수 있습니다.
