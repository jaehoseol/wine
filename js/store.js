// 데이터 계층. wines.json 이 유일한 원본이다. (와인은 git 커밋으로만 추가된다)
// 저장 방식을 바꾸게 되면 이 파일만 교체하면 된다.
import { validateWines } from './schema.js';

let wines = [];
let loadWarnings = [];

export const getWines = () => wines;
export const getLoadWarnings = () => loadWarnings;

/** wines.json 을 불러와 검증한다. 실패하면 Error 를 던진다. */
export async function loadWines() {
  loadWarnings = [];
  const res = await fetch('./wines.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { wines: ok, errors, warnings } = validateWines(await res.json());
  if (errors.length) loadWarnings.push(`wines.json 에서 ${errors.length}건을 제외했습니다. (${errors[0]})`);
  if (warnings.length) console.warn('wines.json 출처 경고:', warnings);
  wines = ok;
  return wines;
}
