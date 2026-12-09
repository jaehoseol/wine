# 🍷 Interactive Wine Discovery Map (`wine.jaehoseol.com`)

상황·음식(가로축)과 와인 종류·품종·산지(세로축)가 교차하여 한국에서 구매 가능한 와인을 추천하는 양방향 탐색 지도입니다.

## 📁 프로젝트 구조
- `index.html`: 메인 웹 애플리케이션 (UI, 일러스트 아이콘, SVG 실시간 연결선 렌더링)
- `wines.json`: 초보자용(24종) + 애호가용(24종) 와인 데이터

## ➕ 와인 데이터 추가/수정 방법
1. **웹 UI에서 직접 추가 후 내보내기:**
   - 우측 상단 `+ 와인 추가` 버튼으로 새 와인을 등록한 뒤 `wines.json 다운로드`를 클릭해 기존 `wines.json` 파일에 덮어씁니다.
2. **직접 JSON 편집:**
   - `wines.json` 배열에 동일한 스키마(`level`, `type`, `grape`, `region`, `food`, `mood`, `budget` 등)로 객체를 추가하고 `git push` 하면 자동 배포됩니다.

