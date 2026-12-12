#!/usr/bin/env node
// wines.json 검증 스크립트. 자동 추가 PR 을 머지하기 전 게이트로 쓴다.
//
//   node scripts/validate-wines.mjs                       # 전체 스키마/중복 검사
//   node scripts/validate-wines.mjs --against origin/main # + "기존 항목 불변, 끝에 1종만 추가" 검사
//   옵션: --max-added N (기본 1)
//
// 하나라도 어긋나면 종료 코드 1. (런타임과 달리 잘못된 항목을 "건너뛰지" 않고 실패시킨다.)
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { validateWines } from '../js/schema.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name, def = null) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
const against = opt('--against');
const maxAdded = Number(opt('--max-added', '1'));

const problems = [];
const fail = (msg) => problems.push(msg);
const norm = (s) => s.toLowerCase().replace(/[\s\-·.']/g, '');

function parseFile(text, label) {
  try { return JSON.parse(text); } catch (e) { fail(`${label}: JSON 파싱 실패 (${e.message})`); return null; }
}

const current = parseFile(readFileSync(path.join(root, 'wines.json'), 'utf8'), 'wines.json');
if (current) {
  const { wines, errors, warnings } = validateWines(current);
  errors.forEach(e => fail(`스키마: ${e}`));
  warnings.forEach(e => fail(`출처: ${e}`));   // 런타임은 잘못된 출처를 버리지만, 게이트는 실패시킨다
  if (wines.length !== current.length) fail('스키마 검증을 통과하지 못한 항목이 있습니다.');

  // 이름 / 영문명 중복 (표기 차이 무시)
  for (const key of ['name', 'en']) {
    const seen = new Map();
    for (const w of wines) {
      if (!w[key]) continue;
      const k = norm(w[key]);
      if (seen.has(k)) fail(`중복 ${key}: "${w[key]}" (${seen.get(k)}, ${w.id})`);
      else seen.set(k, w.id);
    }
  }

  if (against) {
    let baseText;
    try {
      baseText = execFileSync('git', ['show', `${against}:wines.json`], { cwd: root, encoding: 'utf8' });
    } catch {
      fail(`기준 ${against} 의 wines.json 을 읽지 못했습니다.`);
    }
    const base = baseText ? parseFile(baseText, `${against}:wines.json`) : null;
    if (base) {
      // 기존 항목: 내용과 순서가 그대로여야 한다.
      const changed = base.filter((b, i) => JSON.stringify(current[i]) !== JSON.stringify(b));
      if (changed.length) {
        fail(`기존 항목이 변경/삭제/이동됨: ${changed.slice(0, 3).map(b => b.id).join(', ')}${changed.length > 3 ? ` 외 ${changed.length - 3}건` : ''}`);
      }
      const added = current.slice(base.length);
      if (added.length < 1) fail('추가된 와인이 없습니다.');
      if (added.length > maxAdded) fail(`한 번에 ${maxAdded}종까지만 추가할 수 있습니다. (${added.length}종 추가됨)`);

      // 새 항목은 선택 필드도 채워져 있어야 한다.
      for (const w of added) {
        const prefix = w.level === 'beginner' ? 'b' : 'e';
        if (!new RegExp(`^${prefix}\\d+$`).test(w.id)) fail(`${w.id}: id 는 ${prefix}<숫자> 형식이어야 합니다.`);
        for (const key of ['en', 'price', 'where']) if (!w[key]) fail(`${w.id}: ${key} 가 비어 있습니다.`);
        if (w.price && !/\d/.test(w.price)) fail(`${w.id}: price 에 숫자가 없습니다.`);
        if (!Array.isArray(w.sources) || w.sources.length < 1) fail(`${w.id}: 직접 확인한 출처(sources)가 1개 이상 필요합니다.`);
      }
      if (!problems.length) console.log(`추가: ${added.map(w => `${w.id} ${w.name}`).join(', ')}`);
    }
  }
  if (!problems.length) console.log(`OK: ${current.length}종 검증 통과`);
}

if (problems.length) {
  console.error('검증 실패:\n' + problems.map(p => ` - ${p}`).join('\n'));
  process.exit(1);
}
