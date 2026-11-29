const NS = 'http://www.w3.org/2000/svg';
const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const FADE = 'url(#fade)';

function el(parent, tag, attrs = {}, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  parent.appendChild(node);
  return node;
}

/* An SVG over the whole chart box, with the mark's gold fade (top to bottom
   of each shape) and a 45° stripe mask for marks within the noise. */
function canvas(id) {
  const host = document.getElementById(id);
  const { width, height } = host.getBoundingClientRect();
  const svg = el(host, 'svg', { viewBox: `0 0 ${width} ${height}` });
  const defs = el(svg, 'defs');
  const fade = el(defs, 'linearGradient', { id: 'fade', x1: 0, y1: 0, x2: 0, y2: 1 });
  el(fade, 'stop', { offset: 0, 'stop-color': css('--mark-hi') });
  el(fade, 'stop', { offset: 1, 'stop-color': css('--mark-lo') });
  const stripes = el(defs, 'pattern', { id: 'stripes', width: 12, height: 12, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' });
  el(stripes, 'rect', { width: 5, height: 12, fill: 'white' });
  const mask = el(defs, 'mask', { id: 'hatch', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width, height });
  el(mask, 'rect', { x: 0, y: 0, width, height, fill: 'url(#stripes)' });
  return { svg, width, height };
}

function brand() {
  const host = document.querySelector('.brand');
  host.insertAdjacentHTML(
    'afterbegin',
    `<svg viewBox="9 14 46 36" fill="none" aria-hidden="true">
      <defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="19" x2="0" y2="46">
        <stop offset="0" stop-color="${css('--mark-hi')}"/><stop offset="1" stop-color="${css('--mark-lo')}"/>
      </linearGradient></defs>
      <g stroke="url(#g)" stroke-width="6" stroke-linecap="round">
        <path d="M14 46V31"/><path d="M23 46V24"/><path d="M32 46V19"/><path d="M41 46V24"/><path d="M50 46V31"/>
      </g></svg>`,
  );
}

function legend(svg, x, y, items) {
  let cx = x;
  for (const item of items.slice().reverse()) {
    const t = el(svg, 'text', { x: cx, y, 'text-anchor': 'end', 'dominant-baseline': 'middle', 'font-size': 21, fill: css('--mut') }, item.label);
    const w = t.getComputedTextLength();
    el(svg, 'circle', { cx: cx - w - 18, cy: y, r: 9, fill: item.color });
    cx -= w + 60;
  }
}

/* Rows of before and after values on one 0 to 100% scale, the line between
   them showing the change. */
function dumbbell(id, rows, opts) {
  const { svg, width, height } = canvas(id);
  const old = css('--old'), bg = css('--bg');
  const left = opts.labelWidth, right = width - 70, top = 64, bottom = height - 48;
  const x = (v) => left + ((right - left) * v) / 100;
  const rowH = (bottom - top) / rows.length;

  for (const v of [0, 25, 50, 75, 100]) {
    el(svg, 'line', { x1: x(v), x2: x(v), y1: top - 16, y2: bottom, stroke: css('--line'), 'stroke-width': 2 });
    el(svg, 'text', { x: x(v), y: bottom + 34, 'text-anchor': 'middle', 'font-size': 19, fill: css('--dim') }, `${v}%`);
  }
  legend(svg, right, 16, [
    { label: 'Before tuning', color: old },
    { label: 'After tuning', color: FADE },
  ]);

  rows.forEach((r, i) => {
    const cy = top + rowH * i + rowH / 2;
    el(svg, 'text', { x: 0, y: cy, 'dominant-baseline': 'middle', 'font-size': opts.labelSize, 'font-weight': 600, fill: css('--text') }, r.label);
    el(svg, 'line', { x1: x(r.before), x2: x(r.after), y1: cy, y2: cy, stroke: css('--cardb'), 'stroke-width': opts.bar, 'stroke-linecap': 'round' });
    el(svg, 'circle', { cx: x(r.before), cy, r: opts.dot, fill: old, stroke: bg, 'stroke-width': 3 });
    el(svg, 'circle', { cx: x(r.after), cy, r: opts.dot + 2, fill: FADE, stroke: bg, 'stroke-width': 3 });
    el(svg, 'text', { x: x(r.before) - opts.dot - 12, y: cy, 'text-anchor': 'end', 'dominant-baseline': 'middle', 'font-size': opts.valueSize * 0.86, fill: css('--mut') }, opts.fmt(r.before));
    el(svg, 'text', { x: x(r.after) + opts.dot + 14, y: cy, 'dominant-baseline': 'middle', 'font-size': opts.valueSize, 'font-weight': 680, fill: css('--text') }, opts.fmt(r.after));
  });
  return { svg, x, rowY: (i) => top + rowH * i + rowH / 2, rowH };
}

/* Horizontal bars from one baseline, the value after each bar's end. */
function bars(id, rows, opts) {
  const { svg, width, height } = canvas(id);
  const left = opts.labelWidth, right = width - opts.valueRoom, top = 0;
  const gap = rows.some((r) => r.split) ? 24 : 0;
  const rowH = (height - top - gap) / rows.length;
  const x = (v) => left + ((right - left) * v) / opts.max;
  let y = top;
  for (const r of rows) {
    if (r.split) {
      el(svg, 'line', { x1: 0, x2: width - 40, y1: y + gap / 2, y2: y + gap / 2, stroke: css('--line'), 'stroke-width': 2 });
      y += gap;
    }
    const cy = y + rowH / 2;
    if (opts.track) el(svg, 'rect', { x: left, y: cy - opts.bar / 2, width: right - left, height: opts.bar, rx: 6, fill: css('--card') });
    const lab = el(svg, 'text', { x: 0, y: cy, 'dominant-baseline': 'middle', 'font-size': opts.labelSize, 'font-weight': r.strong ? 640 : 500, fill: r.strong ? css('--text') : css('--mut') }, r.label);
    if (r.sub) {
      lab.setAttribute('y', cy - opts.labelSize * 0.42);
      el(svg, 'text', { x: 0, y: cy + opts.labelSize * 0.68, 'dominant-baseline': 'middle', 'font-size': opts.labelSize * 0.74, fill: css('--mut') }, r.sub);
    }
    const w = Math.max(x(r.value) - left, 8);
    el(svg, 'rect', { x: left, y: cy - opts.bar / 2, width: w, height: opts.bar, rx: opts.track ? 6 : 4, fill: r.gold ? FADE : css('--old') });
    el(svg, 'text', { x: left + w + 18, y: cy, 'dominant-baseline': 'middle', 'font-size': opts.valueSize, 'font-weight': 680, fill: css('--text') }, opts.fmt(r.value));
    y += rowH;
  }
}
