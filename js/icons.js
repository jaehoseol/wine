// 아이콘은 모두 코드에 박힌 상수 SVG 다. (사용자 데이터가 섞이지 않는다)
import { svgFromString } from './dom.js';

export const ICONS = {
  "소고기·스테이크": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M4 13c0-4 3.5-7 9-7 4.2 0 7 2.2 7 5.5 0 3.8-3.8 6.5-9.5 6.5C6.5 18 4 16 4 13Z" fill="#c94a4a" stroke="#7a1c1c" stroke-width="1.6"/><circle cx="15.5" cy="11" r="1.8" fill="#fff5e6"/><path d="M7 11.5c2-.8 4.5-.8 6.5 0M6.5 14c2.5-.7 5-.7 7.5 0" stroke="#f7b2b2" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  "삼겹살·양념육": `<svg class="ico" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="12" rx="3" fill="#e07a5f" stroke="#8c2d19" stroke-width="1.6"/><path d="M3 10h18M3 14h18" stroke="#fde2d2" stroke-width="2"/><circle cx="8" cy="8" r="1" fill="#8c2d19"/><circle cx="16" cy="16" r="1" fill="#8c2d19"/></svg>`,
  "해산물·회·초밥": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M3 12c3.5-4.5 9.5-4.5 13 0l4-3v6l-4-3c-3.5 4.5-9.5 4.5-13 0Z" fill="#4ea8de" stroke="#1d4e89" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7.5" cy="11.5" r="1.2" fill="#fff"/></svg>`,
  "치킨·튀김·피자": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M12 3L4 19h16L12 3Z" fill="#f4a261" stroke="#9c4221" stroke-width="1.6" stroke-linejoin="round"/><circle cx="11" cy="12" r="1.5" fill="#d62828"/><circle cx="14" cy="15.5" r="1.4" fill="#d62828"/><circle cx="9.5" cy="16" r="1.2" fill="#e9c46a"/></svg>`,
  "한식·매운음식": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M4 12h16a8 8 0 0 1-16 0Z" fill="#d62828" stroke="#780000" stroke-width="1.6"/><path d="M8 8c0-1.5 1.5-2 1.5-3.5M12 8c0-1.5 1.5-2 1.5-3.5M16 8c0-1.5 1.5-2 1.5-3.5" stroke="#e76f51" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  "치즈·과일·디저트": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M3 10l10-5 8 5v8H3v-8Z" fill="#f9c74f" stroke="#b58308" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9" cy="14" r="1.5" fill="#d99b06"/><circle cx="15" cy="13" r="1.8" fill="#d99b06"/></svg>`,
  "비 오는 날·쌀쌀한 밤": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M6 14a4 4 0 0 1 .8-7.9A5.5 5.5 0 0 1 17.5 8a3.5 3.5 0 0 1 .5 6H6Z" fill="#6c8ead" stroke="#2c4966" stroke-width="1.5"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" stroke="#3a86ff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  "화창한 낮·피크닉": `<svg class="ico" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4.5" fill="#ffb703" stroke="#fb8500" stroke-width="1.6"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4" stroke="#fb8500" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  "파티·기념일": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M7 4h4l-1 7H8L7 4ZM13 4h4l-1 7h-2l-1-7Z" fill="#ffd166" stroke="#b58308" stroke-width="1.5"/><path d="M9 11v7M15 11v7M6 18h6M12 18h6" stroke="#7f5539" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  "혼술·가벼운 저녁": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M15.5 4.5A7.5 7.5 0 1 0 19.5 16 6.5 6.5 0 0 1 15.5 4.5Z" fill="#7209b7" stroke="#3c096c" stroke-width="1.5"/></svg>`,
  "1~2만 원대": `<svg class="ico" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" fill="#80ed99" stroke="#2d6a4f" stroke-width="1.6"/><text x="12" y="15.5" text-anchor="middle" font-size="10" font-weight="800" fill="#1b4332">₩</text></svg>`,
  "3~4만 원대": `<svg class="ico" viewBox="0 0 24 24" fill="none"><circle cx="10" cy="12" r="7" fill="#ffd166" stroke="#b58308" stroke-width="1.5"/><circle cx="15" cy="12" r="7" fill="#f4a261" stroke="#9c4221" stroke-width="1.5"/></svg>`,
  "5만 원 이상": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M12 3l6 6-6 12L6 9l6-6Z" fill="#90e0ef" stroke="#0077b6" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  "5~10만 원대": `<svg class="ico" viewBox="0 0 24 24" fill="none"><circle cx="10" cy="12" r="7" fill="#ffd166" stroke="#b58308" stroke-width="1.5"/><circle cx="15" cy="12" r="7" fill="#f4a261" stroke="#9c4221" stroke-width="1.5"/></svg>`,
  "10~15만 원대": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M12 3l6 6-6 12L6 9l6-6Z" fill="#90e0ef" stroke="#0077b6" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  "15만 원 이상": `<svg class="ico" viewBox="0 0 24 24" fill="none"><path d="M4 17l2-9 6 4 6-4 2 9H4Z" fill="#ffbe0b" stroke="#9b5de5" stroke-width="1.6" stroke-linejoin="round"/></svg>`
};

const GRAPE_COLORS = { 레드: '#8b1e3f', 화이트: '#c9a227', 스파클링: '#2a9d8f' };

function grapeIcon(type) {
  const color = GRAPE_COLORS[type] || '#d65a7a';
  return `<svg class="ico" viewBox="0 0 24 24" fill="none"><circle cx="10" cy="10" r="2.3" fill="${color}"/><circle cx="14" cy="10" r="2.3" fill="${color}"/><circle cx="12" cy="13.5" r="2.3" fill="${color}"/><circle cx="12" cy="17" r="2.1" fill="${color}"/><path d="M12 7.5V4.5c1.5 0 2.8.6 3.5 1.5" stroke="#4a7c59" stroke-width="1.6" stroke-linecap="round"/></svg>`;
}

/** 축 값(val)에 맞는 아이콘 노드를 돌려준다. 없으면 null. */
export function iconFor(key, val, sampleType) {
  if (Object.hasOwn(ICONS, val)) return svgFromString(ICONS[val]);
  if (key === 'type' || key === 'grape') return svgFromString(grapeIcon(sampleType));
  return null;
}
