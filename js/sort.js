// 순수 함수 모듈 (DOM 의존 없음).

/**
 * 조건에 일치하는 와인을 앞으로 올린다. 각 그룹 안의 원래 순서는 유지한다(안정 정렬).
 * @param {object[]} pool 현재 탭의 와인 목록 (원래 순서)
 * @param {(wine: object) => boolean} isMatch
 * @param {boolean} active 필터/핀이 하나라도 걸려 있는가. false 면 원래 순서 그대로.
 * @returns {{ wine: object, matched: boolean }[]}
 */
export function orderByMatch(pool, isMatch, active) {
  const items = pool.map(wine => ({ wine, matched: isMatch(wine) }));
  if (!active) return items;
  return [...items.filter(i => i.matched), ...items.filter(i => !i.matched)];
}
