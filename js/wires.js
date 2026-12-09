// 선택된 노드 → 일치 카드로 SVG 연결선을 그린다. (데스크톱 전용: 모바일은 CSS로 숨김)
import { state, LEFT_KEYS } from './state.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const WRAPPER_PAD = 28; // .map-wrapper 의 좌우 패딩 (css 와 동일)

export function drawWires() {
  const svg = document.getElementById('wire-svg');
  const wrapper = document.getElementById('map-wrapper');
  if (!svg || !wrapper) return;
  svg.replaceChildren();

  const hasAnyFilter = Object.values(state.filters).some(Boolean) || state.pinnedWineId;
  if (!hasAnyFilter) return;

  const wRect = wrapper.getBoundingClientRect();
  const activeCards = Array.from(document.querySelectorAll('.wine-card:not(.dimmed)'));
  const selectedNodes = Array.from(document.querySelectorAll('.node-btn.selected'));
  const opacity = activeCards.length > 8 ? '0.28' : '0.55';

  for (const node of selectedNodes) {
    const nRect = node.getBoundingClientRect();
    const isLeft = LEFT_KEYS.includes(node.dataset.key);
    const color = isLeft ? '#2a6f4e' : '#6b1d2f';

    const startX = (isLeft ? nRect.right : (nRect.left + nRect.right) / 2) - wRect.left - WRAPPER_PAD;
    const startY = (isLeft ? (nRect.top + nRect.bottom) / 2 : nRect.bottom) - wRect.top;

    for (const card of activeCards) {
      const cRect = card.getBoundingClientRect();
      const endX = (isLeft ? cRect.left : (cRect.left + cRect.right) / 2) - wRect.left - WRAPPER_PAD;
      const endY = (isLeft ? (cRect.top + cRect.bottom) / 2 : cRect.top) - wRect.top;

      const d = isLeft
        ? `M ${startX} ${startY} C ${startX + 45} ${startY}, ${endX - 45} ${endY}, ${endX} ${endY}`
        : `M ${startX} ${startY} C ${startX} ${startY + 45}, ${endX} ${endY - 45}, ${endX} ${endY}`;

      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', color);
      path.setAttribute('stroke-width', '2');
      path.setAttribute('stroke-opacity', opacity);
      svg.appendChild(path);
    }
  }
}
