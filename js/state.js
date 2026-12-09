// 화면 상태. 필터 키 목록은 여기서만 정의한다.
export const TOP_KEYS = ['type', 'grape', 'region'];
export const LEFT_KEYS = ['food', 'mood', 'budget'];
export const FILTER_KEYS = [...TOP_KEYS, ...LEFT_KEYS];
export const FILTER_LABELS = { type: '종류', grape: '품종', region: '산지', food: '음식', mood: '무드', budget: '예산' };

export function emptyFilters() {
  return Object.fromEntries(FILTER_KEYS.map(k => [k, null]));
}

export const state = {
  level: 'beginner',
  filters: emptyFilters(),
  pinnedWineId: null,
  showUnmatched: false,      // 모바일: 불일치 카드 펼침 여부
  filtersCollapsed: false,   // 모바일: 필터 패널 접힘 여부
};

export function resetSelection() {
  state.pinnedWineId = null;
  state.filters = emptyFilters();
  state.showUnmatched = false;
}
