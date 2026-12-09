// 와인 데이터 스키마: 허용 값(enum)과 검증을 한 곳에서 관리한다.
// 폼 선택지, 로드 시 검증, CSS 클래스 화이트리스트가 모두 이 정의를 쓴다.

export const LEVELS = { beginner: '초보자용', enthusiast: '애호가용' };
export const TYPES = ['레드', '화이트', '스파클링', '로제', '디저트'];
export const FOODS = ['소고기·스테이크', '삼겹살·양념육', '해산물·회·초밥', '치킨·튀김·피자', '한식·매운음식', '치즈·과일·디저트'];
export const MOODS = ['비 오는 날·쌀쌀한 밤', '화창한 낮·피크닉', '파티·기념일', '혼술·가벼운 저녁'];
export const BUDGETS = ['1~2만 원대', '3~4만 원대', '5만 원 이상', '5~10만 원대', '10~15만 원대', '15만 원 이상'];

// 자유 입력 필드: [필수 여부, 최대 길이]
const TEXT_FIELDS = {
  name:   [true, 80],
  en:     [false, 120],
  grape:  [true, 60],
  region: [true, 60],
  price:  [false, 40],
  note:   [true, 300],
  where:  [false, 80],
};

const ID_PATTERN = /^[A-Za-z0-9_-]{1,40}$/;

/**
 * 와인 객체 하나를 검증하고 정리된 사본을 돌려준다.
 * 실패하면 { ok: false, error } 를 돌려준다. (원본은 수정하지 않는다)
 */
export function validateWine(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: '객체가 아닙니다.' };
  }
  if (typeof raw.id !== 'string' || !ID_PATTERN.test(raw.id)) {
    return { ok: false, error: 'id 형식이 올바르지 않습니다.' };
  }
  if (!Object.hasOwn(LEVELS, raw.level)) return { ok: false, error: '레벨 값이 올바르지 않습니다.' };
  if (!TYPES.includes(raw.type)) return { ok: false, error: '종류 값이 올바르지 않습니다.' };
  if (!FOODS.includes(raw.food)) return { ok: false, error: '음식 값이 올바르지 않습니다.' };
  if (!MOODS.includes(raw.mood)) return { ok: false, error: '무드 값이 올바르지 않습니다.' };
  if (!BUDGETS.includes(raw.budget)) return { ok: false, error: '예산 값이 올바르지 않습니다.' };

  const wine = { id: raw.id, level: raw.level, type: raw.type, food: raw.food, mood: raw.mood, budget: raw.budget };
  for (const [key, [required, max]] of Object.entries(TEXT_FIELDS)) {
    const v = raw[key] ?? '';
    if (typeof v !== 'string') return { ok: false, error: `${key} 는 문자열이어야 합니다.` };
    const t = v.trim();
    if (required && !t) return { ok: false, error: `${key} 는 필수입니다.` };
    if (t.length > max) return { ok: false, error: `${key} 는 ${max}자 이하여야 합니다.` };
    wine[key] = t;
  }
  return { ok: true, wine };
}

/**
 * 와인 배열을 검증한다. 잘못된 항목과 중복 id는 건너뛰고 사유를 모아 돌려준다.
 */
export function validateWines(list) {
  if (!Array.isArray(list)) return { wines: [], errors: ['최상위 값이 배열이 아닙니다.'] };
  const wines = [];
  const errors = [];
  const seen = new Set();
  list.forEach((raw, i) => {
    const r = validateWine(raw);
    if (!r.ok) { errors.push(`#${i}: ${r.error}`); return; }
    if (seen.has(r.wine.id)) { errors.push(`#${i}: 중복 id (${r.wine.id})`); return; }
    seen.add(r.wine.id);
    wines.push(r.wine);
  });
  return { wines, errors };
}
