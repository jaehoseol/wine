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

// 출처 링크: 표시 이름 → 허용 호스트. 이 목록에 없는 주소는 카드에 그리지 않는다.
export const SOURCE_HOSTS = {
  '데일리샷': 'dailyshot.co',
  'wine21': 'www.wine21.com',
  '도토리와인': 'idataground.com',
};
export const MAX_SOURCES = 4;
const MAX_URL_LENGTH = 300;

/** 출처 하나를 검증한다. 통과하면 정규화된 { name, url } 을, 아니면 null 을 돌려준다. */
function validateSource(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const { name, url } = raw;
  if (typeof name !== 'string' || !Object.hasOwn(SOURCE_HOSTS, name)) return null;
  if (typeof url !== 'string' || url.length > MAX_URL_LENGTH) return null;
  let u;
  try { u = new URL(url); } catch { return null; }
  if (u.protocol !== 'https:' || u.hostname !== SOURCE_HOSTS[name]) return null;
  if (u.username || u.password || u.port) return null;
  return { name, url: u.href };
}

/**
 * 와인 객체 하나를 검증하고 정리된 사본을 돌려준다.
 * 실패하면 { ok: false, error } 를 돌려준다. (원본은 수정하지 않는다)
 * 출처(sources)는 선택 항목이다. 잘못된 출처는 와인을 제외하는 대신 버리고 warnings 로 알린다.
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

  const warnings = [];
  wine.sources = [];
  if (raw.sources !== undefined) {
    if (!Array.isArray(raw.sources)) {
      warnings.push(`${raw.id}: sources 는 배열이어야 합니다.`);
    } else {
      if (raw.sources.length > MAX_SOURCES) warnings.push(`${raw.id}: 출처는 ${MAX_SOURCES}개까지만 허용합니다.`);
      for (const s of raw.sources.slice(0, MAX_SOURCES)) {
        const v = validateSource(s);
        if (!v) warnings.push(`${raw.id}: 허용되지 않은 출처를 버렸습니다.`);
        else if (wine.sources.some(x => x.url === v.url)) warnings.push(`${raw.id}: 중복 출처를 버렸습니다.`);
        else wine.sources.push(v);
      }
    }
  }
  return { ok: true, wine, warnings };
}

/**
 * 와인 배열을 검증한다. 잘못된 항목과 중복 id는 건너뛰고 사유를 모아 돌려준다.
 * (errors: 제외된 와인, warnings: 와인은 남기되 버려진 출처)
 */
export function validateWines(list) {
  if (!Array.isArray(list)) return { wines: [], errors: ['최상위 값이 배열이 아닙니다.'], warnings: [] };
  const wines = [];
  const errors = [];
  const warnings = [];
  const seen = new Set();
  list.forEach((raw, i) => {
    const r = validateWine(raw);
    if (!r.ok) { errors.push(`#${i}: ${r.error}`); return; }
    if (seen.has(r.wine.id)) { errors.push(`#${i}: 중복 id (${r.wine.id})`); return; }
    seen.add(r.wine.id);
    warnings.push(...r.warnings);
    wines.push(r.wine);
  });
  return { wines, errors, warnings };
}
