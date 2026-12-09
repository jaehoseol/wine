import { h, clear } from './dom.js';
import { LEVELS, TYPES, FOODS, MOODS, BUDGETS } from './schema.js';
import { addWine } from './store.js';

const select = (name, options) =>
  h('select', { name, required: true },
    options.map(o => (Array.isArray(o) ? h('option', { value: o[0] }, o[1]) : h('option', { value: o }, o))));

const field = (label, control, full = false) =>
  h('div', { class: 'form-group' + (full ? ' full' : '') }, h('label', {}, label), control);

const text = (name, placeholder, max, required = false) =>
  h('input', { type: 'text', name, placeholder, maxlength: max, required });

/** 폼을 스키마 enum 으로 생성한다. onAdded: 추가 성공 후 호출 */
export function setupModal(onAdded) {
  const modal = document.getElementById('add-modal');
  const form = document.getElementById('add-wine-form');
  const error = h('p', { class: 'form-error', hidden: true });

  const close = () => modal.classList.remove('open');
  const open = () => { error.hidden = true; modal.classList.add('open'); };

  clear(form).append(
    h('div', { class: 'form-grid' },
      field('레벨 구분', select('level', Object.entries(LEVELS))),
      field('와인 종류', select('type', TYPES)),
      field('한글 와인명', text('name', '예: 샤또 마고 파비용 루즈', 80, true)),
      field('영문/원어명', text('en', 'Pavillon Rouge du Château Margaux', 120)),
      field('포도 품종', text('grape', '예: 보르도 블렌딩', 60, true)),
      field('생산 지역', text('region', '예: 프랑스 (메독)', 60, true)),
      field('음식 매칭', select('food', FOODS)),
      field('날씨 & 무드', select('mood', MOODS)),
      field('예산 구간', select('budget', BUDGETS)),
      field('예상 가격대', text('price', '예: 45,000원', 40)),
      field('한 줄 테이스팅 팁',
        h('textarea', { name: 'note', rows: 2, maxlength: 300, required: true, placeholder: '특징 및 추천 이유를 입력하세요' }), true),
      field('주요 구매처', text('where', '예: 와인앤모어, 대형마트', 80), true),
    ),
    error,
    h('div', { class: 'modal-actions' },
      h('button', { type: 'button', class: 'action-btn', onclick: close }, '취소'),
      h('button', { type: 'submit', class: 'action-btn primary' }, '추가하기'),
    ),
  );

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const r = addWine(Object.fromEntries(new FormData(form)));
    if (!r.ok) {
      error.textContent = r.error;
      error.hidden = false;
      return;
    }
    if (r.warning) alert(r.warning);
    close();
    form.reset();
    onAdded();
  });

  document.getElementById('btn-open-add').addEventListener('click', open);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}
