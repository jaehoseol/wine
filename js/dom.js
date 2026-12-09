// DOM 헬퍼. 데이터는 항상 textContent(텍스트 노드)로만 넣는다 → XSS 방지.
// innerHTML 은 사용하지 않는다. (신뢰된 코드 상수인 SVG 아이콘만 svgFromString 으로 파싱)

/**
 * h('div', { class: 'a', dataset: { k: 'v' }, onclick: fn }, '텍스트', childNode, ...)
 * - on* 속성은 addEventListener 로 연결한다.
 * - 문자열/숫자 자식은 텍스트 노드가 되므로 HTML로 해석되지 않는다.
 */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

export function clear(el) {
  el.replaceChildren();
  return el;
}

// 코드에 박힌 SVG 상수 문자열 전용. 사용자 데이터는 절대 넘기지 말 것.
const tpl = document.createElement('template');
export function svgFromString(svgString) {
  tpl.innerHTML = svgString;
  return tpl.content.firstElementChild.cloneNode(true);
}
