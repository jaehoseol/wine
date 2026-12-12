import { h, clear } from './dom.js';
import { iconFor } from './icons.js';
import { LEVELS } from './schema.js';
import { getWines } from './store.js';
import { orderByMatch } from './sort.js';
import { drawWires } from './wires.js';
import {
  state, resetSelection, FILTER_KEYS, FILTER_LABELS, LEFT_KEYS,
} from './state.js';

const $ = (id) => document.getElementById(id);
const LEVEL_SHORT = { beginner: '초보자', enthusiast: '애호가' };

function getPool() {
  const all = getWines();
  return state.level === 'all' ? all : all.filter(w => w.level === state.level);
}

function matchesFilters(wine, ignoreKey = null) {
  for (const [k, v] of Object.entries(state.filters)) {
    if (k === ignoreKey || !v) continue;
    if (wine[k] !== v) return false;
  }
  return true;
}

function uniqueValues(pool, key) {
  const map = new Map();
  for (const w of pool) map.set(w[key], (map.get(w[key]) || 0) + 1);
  return Array.from(map.keys());
}

function renderAxis(key, pool) {
  const el = clear($(`nodes-${key}`));
  for (const val of uniqueValues(pool, key)) {
    const possible = pool.filter(w => w[key] === val && matchesFilters(w, key)).length;
    const selected = state.filters[key] === val;
    const sample = pool.find(w => w[key] === val);
    const icon = iconFor(key, val, sample?.type);
    const cnt = h('span', { class: 'cnt' }, possible);

    const btn = h('button', {
      class: 'node-btn' + (selected ? ' selected' : '') + (!selected && possible === 0 ? ' dimmed' : ''),
      type: 'button',
      dataset: { key, val },
      onclick: () => {
        state.pinnedWineId = null;
        state.filters[key] = selected ? null : val;
        render();
      },
    },
      LEFT_KEYS.includes(key) ? h('span', { class: 'node-left-content' }, icon, h('span', {}, val)) : [icon, h('span', {}, val)],
      cnt,
    );
    el.append(btn);
  }
}

function renderChips(pool) {
  const el = clear($('active-chips'));
  const active = Object.entries(state.filters).filter(([, v]) => v);
  if (state.pinnedWineId) {
    const pw = pool.find(w => w.id === state.pinnedWineId);
    if (pw) el.append(h('span', { class: 'chip' }, `🎯 역추적 중: ${pw.name} `, h('button', { type: 'button', onclick: clearSelection }, '✕')));
  } else if (active.length === 0) {
    el.append(h('span', { class: 'hint' }, '조건을 클릭하거나 와인 카드를 눌러 양방향 경로를 역추적해 보세요.'));
  } else {
    for (const [k, v] of active) {
      el.append(h('span', { class: 'chip' }, `${FILTER_LABELS[k]}: ${v} `,
        h('button', { type: 'button', onclick: () => { state.filters[k] = null; render(); } }, '✕')));
    }
  }
}

function clearSelection() {
  resetSelection();
  render();
}

function wineCard(w, matched) {
  const pinned = state.pinnedWineId === w.id;
  return h('div', {
    class: 'wine-card' + (matched ? '' : ' dimmed unmatched') + (pinned ? ' pinned' : ''),
    dataset: { wineId: w.id },
    onclick: () => {
      if (pinned) {
        resetSelection();
      } else {
        state.pinnedWineId = w.id;
        state.showUnmatched = false;
        state.filters = Object.fromEntries(FILTER_KEYS.map(k => [k, w[k]]));
      }
      render();
    },
  },
    h('span', { class: 'port-top' }),
    h('span', { class: 'port-left' }),
    h('div', {},
      h('div', { class: 'card-top' },
        h('span', { class: `badge-type type-${w.type}` }, w.type),   // w.type 은 schema enum 으로 검증됨
        h('span', { class: 'badge-level' }, LEVEL_SHORT[w.level]),
      ),
      h('div', { class: 'wine-title-wrap' },
        h('div', { class: 'wine-title' }, w.name),
        h('div', { class: 'wine-en' }, w.en),
      ),
      h('div', { class: 'wine-meta' },
        [w.grape, w.region, w.food, w.mood].map(t => h('span', { class: 'meta-tag' }, t)),
      ),
    ),
    h('div', {},
      h('div', { class: 'wine-note' }, w.note),
      h('div', { class: 'wine-foot' },
        h('span', {}, `💰 ${w.price || w.budget}`),
        w.where && h('span', {}, `📍 ${w.where}`),   // 판매처가 확인되지 않은 와인은 표시하지 않는다
      ),
      sourceLinks(w.sources),
    ),
  );
}

// 출처 링크. 주소는 schema.js 가 허용 호스트의 https 만 통과시킨다.
// 카드 클릭(고정/해제)이 같이 일어나지 않도록 전파를 막는다.
function sourceLinks(sources) {
  if (!sources?.length) return null;
  return h('div', { class: 'wine-sources' },
    h('span', {}, '출처'),
    sources.map(s => h('a', {
      href: s.url,
      target: '_blank',
      rel: 'noopener noreferrer',
      onclick: (e) => e.stopPropagation(),
    }, s.name)),
  );
}

function groupDivider(count) {
  return h('button', {
    class: 'group-divider',
    type: 'button',
    onclick: () => { state.showUnmatched = !state.showUnmatched; render(); },
  },
    h('span', { class: 'lbl-desktop' }, `조건에 맞지 않는 와인 ${count}종`),
    h('span', { class: 'lbl-mobile' }, `조건에 안 맞는 와인 ${count}종 ${state.showUnmatched ? '접기 ▲' : '보기 ▼'}`),
  );
}

function renderCards(pool) {
  const hasFilter = Object.values(state.filters).some(Boolean);
  const active = hasFilter || !!state.pinnedWineId;
  const isMatch = (w) => (state.pinnedWineId ? w.id === state.pinnedWineId : matchesFilters(w));
  const ordered = orderByMatch(pool, isMatch, active);
  const matchedCount = ordered.filter(i => i.matched).length;
  const unmatchedCount = ordered.length - matchedCount;

  const grid = clear($('wine-grid'));
  grid.classList.toggle('show-unmatched', state.showUnmatched);

  if (ordered.length === 0) {
    grid.append(h('div', { class: 'notice' }, '표시할 와인이 없습니다.'));
  } else if (active && matchedCount === 0) {
    grid.append(h('div', { class: 'notice' }, '조건에 맞는 와인이 없어요. 조건을 하나 풀어 보세요.'));
  }

  let dividerPlaced = false;
  for (const { wine, matched } of ordered) {
    if (active && !matched && !dividerPlaced) {
      grid.append(groupDivider(unmatchedCount));
      dividerPlaced = true;
    }
    grid.append(wineCard(wine, matched));
  }
  return matchedCount;
}

function renderTabCounts() {
  const all = getWines();
  const counts = {
    beginner: all.filter(w => w.level === 'beginner').length,
    enthusiast: all.filter(w => w.level === 'enthusiast').length,
    all: all.length,
  };
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const lv = btn.dataset.level;
    btn.textContent = `${lv === 'all' ? '전체 보기' : LEVELS[lv]} (${counts[lv]})`;
    btn.classList.toggle('active', lv === state.level);
  });
}

export function render() {
  const pool = getPool();
  $('guide-section').hidden = state.level === 'enthusiast';
  $('board').classList.toggle('filters-collapsed', state.filtersCollapsed);
  $('btn-toggle-filters').textContent = state.filtersCollapsed ? '필터 펼치기 ▼' : '필터 접기 ▲';

  renderTabCounts();
  for (const k of FILTER_KEYS) renderAxis(k, pool);
  renderChips(pool);
  const matched = renderCards(pool);

  $('match-count').textContent = matched;
  $('m-count').textContent = matched;
  requestAnimationFrame(drawWires);
}

export { clearSelection };
