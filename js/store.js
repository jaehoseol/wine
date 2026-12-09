// 데이터 계층. 지금은 wines.json + (임시) localStorage 구현이다.
// 저장 방식은 다음 단계에서 이 파일만 바꿔서 교체할 수 있도록 UI와 분리해 둔다.
import { validateWines, validateWine } from './schema.js';

const LS_KEY = 'wine_map_custom_v2';
let wines = [];
let loadWarnings = [];

export const getWines = () => wines;
export const getLoadWarnings = () => loadWarnings;

function readLocal() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    const { wines: ok, errors } = validateWines(JSON.parse(raw));
    if (errors.length) loadWarnings.push(`저장된 데이터에서 ${errors.length}건을 제외했습니다.`);
    return ok.length ? ok : null;
  } catch {
    loadWarnings.push('브라우저에 저장된 데이터가 손상되어 무시했습니다.');
    return null;
  }
}

/** 데이터를 불러온다. 실패하면 Error 를 던진다. */
export async function loadWines() {
  loadWarnings = [];
  const local = readLocal();
  if (local) { wines = local; return wines; }

  const res = await fetch('./wines.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { wines: ok, errors } = validateWines(await res.json());
  if (errors.length) loadWarnings.push(`wines.json 에서 ${errors.length}건을 제외했습니다. (${errors[0]})`);
  wines = ok;
  return wines;
}

/** 검증을 통과한 와인만 추가한다. { ok, error } 를 돌려준다. */
export function addWine(input) {
  const r = validateWine({ ...input, id: 'custom_' + Date.now() });
  if (!r.ok) return r;
  wines = [r.wine, ...wines];
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(wines));
  } catch {
    return { ok: true, wine: r.wine, warning: '브라우저 저장소에 저장하지 못했습니다. 다운로드로 백업하세요.' };
  }
  return r;
}

export function downloadJson() {
  const blob = new Blob([JSON.stringify(wines, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wines.json';
  a.click();
  URL.revokeObjectURL(url);
}
