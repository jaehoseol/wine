import { loadWines, getLoadWarnings, downloadJson } from './store.js';
import { state, resetSelection } from './state.js';
import { render, clearSelection } from './render.js';
import { drawWires } from './wires.js';
import { setupModal } from './modal.js';

const $ = (id) => document.getElementById(id);

function showNotice(message, isError = false) {
  const el = $('load-notice');
  el.className = 'notice' + (isError ? ' error' : '');
  el.textContent = message;
  el.hidden = false;
}

function bindEvents() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.level = btn.dataset.level;
      resetSelection();
      render();
    });
  });

  $('btn-reset').addEventListener('click', clearSelection);
  $('btn-download-json').addEventListener('click', downloadJson);

  // 모바일 전용 컨트롤
  $('btn-toggle-filters').addEventListener('click', () => {
    state.filtersCollapsed = !state.filtersCollapsed;
    render();
  });
  $('btn-m-filter').addEventListener('click', () => {
    state.filtersCollapsed = false;
    render();
    $('map-wrapper').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('btn-m-results').addEventListener('click', () => {
    $('wine-area').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  window.addEventListener('resize', () => requestAnimationFrame(drawWires));
  setupModal(render);
}

async function init() {
  bindEvents();
  try {
    await loadWines();
    const warnings = getLoadWarnings();
    if (warnings.length) showNotice(warnings.join(' '));
  } catch (err) {
    showNotice('wines.json 을 불러오지 못했습니다. 로컬에서는 `python -m http.server` 같은 정적 서버로 실행해 주세요.', true);
  }
  render();
}

init();
