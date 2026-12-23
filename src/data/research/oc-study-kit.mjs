// Shared chart and number helpers for OnwardCraft's website-crawl studies.
// Each study module (src/data/research/crawl/<slug>.mjs) builds its charts with these,
// so the page and the PNG exports (scripts/research/export-crawl-study-images.mjs) never disagree.
export { chartCss } from './keyword-stuffed-business-name-charts.mjs';
export const SITE_URL = 'https://onwardcraft.com';
export const int = (v) => Number(v).toLocaleString('en-US');
export const pct = (v) => {
  const s = Number(v).toFixed(1);
  return s;
};
export function makeR(data) {
  return (id) => {
    const r = data.rows[id];
    if (!r) throw new Error(`results.csv row ${id} missing from ${data.slug} data file`);
    return r;
  };
}
export function bars(rows, { max, highlight = () => false, muted = () => false, value, note }) {
  return `<ol class="kc-bars">${rows
    .map((r) => {
      const w = max > 0 ? Math.max((r.v / max) * 100, r.v > 0 ? 0.8 : 0) : 0;
      const cls = highlight(r) ? ' is-hl' : muted(r) ? ' is-muted' : '';
      return `<li class="kc-bar${cls}"><span class="kc-bar__label">${r.label}</span><span class="kc-bar__track"><span class="kc-bar__fill" style="width:${w.toFixed(2)}%"></span></span><span class="kc-bar__value">${value(r)}${note ? `<span class="kc-bar__note">${note(r)}</span>` : ''}</span></li>`;
    })
    .join('')}</ol>`;
}
export function table(head, rows, hl = () => false) {
  return `<table class="kc-table"><thead><tr>${head.map((h, i) => `<th${i ? ' class="num"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r, i) => `<tr${hl(r, i) ? ' class="is-hl"' : ''}>${r.map((c, j) => `<td${j ? ' class="num"' : ''}>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;
}
export function big(num, label) {
  return `<div class="kc-big"><span class="kc-big__num">${num}</span><span class="kc-big__label">${label}</span></div>`;
}
export function framer(source) {
  return ({ id, title, sub, body, foot = '' }) =>
    `<div class="kc-chart" id="${id}"><p class="kc-chart__title">${title}</p><p class="kc-chart__sub">${sub}</p>${body}${foot ? `<p class="kc-chart__foot">${foot}</p>` : ''}<p class="kc-chart__source">${source}</p></div>`;
}
export const TRADE = { plumbing: 'Plumbing', hvac_service: 'HVAC', roofing: 'Roofing', electrician: 'Electrical' };

// Feature art for a study: banner (16:9 hero), key-stat card and OG image, all 1200x675/630,
// built from the same numbers as the page. Neutral: brand font, one accent, no logo on charts.
export function featureArt({ kicker, title, sub, big, bigLabel, compare = [], source, glyph = 'grid' }) {
  const max = Math.max(...compare.map((c) => c.v), 0.0001);
  const cmp = compare
    .map((c) => `<div class="b"><span class="l">${c.label}</span><span class="t"><span class="f${c.hl ? ' hl' : ''}" style="width:${((c.v / max) * 100).toFixed(2)}%"></span></span><span class="v">${c.text}</span></div>`)
    .join('');
  const glyphs = {
    grid: '<svg viewBox="0 0 200 200" width="320" height="320" aria-hidden="true"><g fill="none" stroke="#5B33EF" stroke-width="3" opacity=".9"><rect x="20" y="30" width="160" height="120" rx="10"/><line x1="20" y1="58" x2="180" y2="58"/><circle cx="36" cy="44" r="4"/><circle cx="50" cy="44" r="4"/><circle cx="64" cy="44" r="4"/></g><g fill="#5B33EF"><rect x="40" y="76" width="60" height="10" rx="3" opacity=".25"/><rect x="40" y="96" width="110" height="10" rx="3" opacity=".25"/><rect x="40" y="116" width="84" height="10" rx="3" opacity=".25"/></g><g transform="translate(118 108)"><circle cx="30" cy="30" r="30" fill="#5B33EF"/><path d="M18 31l8 8 16-18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>',
  };
  const banner = `<div class="bn"><div class="bn__l"><p class="kick">${kicker}</p><h1>${title}</h1><p class="sub">${sub}</p></div><div class="bn__r">${glyphs[glyph] || glyphs.grid}<div class="bn__stat"><span class="num">${big}</span><span class="lab">${bigLabel}</span></div></div></div>`;
  const card = `<div class="card"><p class="k">${kicker}</p><div class="row"><span class="num">${big}</span><span class="txt">${bigLabel}</span></div><div class="cmp">${cmp}</div><p class="src">${source}</p></div>`;
  const og = `<div class="og"><div class="top"><span class="brand"><span class="dot"></span>OnwardCraft</span><span class="kick">Original research</span></div><div class="mid"><h1>${title}</h1><p class="sub">${sub}</p></div><div class="cmp">${cmp}</div></div>`;
  const css = `
  .bn{width:1200px;height:675px;padding:64px 72px;display:grid;grid-template-columns:1.25fr .9fr;gap:40px;align-items:center;font-family:var(--font-ui);color:var(--ink);background:linear-gradient(135deg,#fff 0%,#F6F7FB 60%,#EFEAFE 100%)}
  .bn .kick{font-size:18px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
  .bn h1{font-family:var(--font-display);font-weight:800;font-size:54px;line-height:1.06;letter-spacing:-.03em;margin:18px 0}
  .bn .sub{font-size:24px;line-height:1.4;color:var(--ink-2)}
  .bn__r{display:flex;flex-direction:column;align-items:center;gap:8px}
  .bn__stat{display:flex;flex-direction:column;align-items:center;text-align:center}
  .bn__stat .num{font-family:var(--font-display);font-weight:800;font-size:96px;line-height:1;color:var(--accent);letter-spacing:-.04em}
  .bn__stat .lab{font-size:20px;color:var(--ink-2);max-width:380px;line-height:1.35}
  .card{width:1200px;height:630px;padding:60px 72px;display:flex;flex-direction:column;justify-content:space-between;font-family:var(--font-ui);color:var(--ink);background:#fff;border-top:10px solid var(--accent)}
  .card .k{font-size:22px;font-weight:600;color:var(--ink-3)}
  .card .row{display:flex;align-items:center;gap:40px}
  .card .num{font-family:var(--font-display);font-weight:800;font-size:150px;line-height:.9;letter-spacing:-.04em;color:var(--accent)}
  .card .txt{font-size:30px;line-height:1.3;font-weight:600;max-width:640px}
  .cmp{display:grid;gap:12px}
  .b{display:grid;grid-template-columns:340px 1fr 110px;align-items:center;gap:18px;font-size:22px}
  .b .l{color:var(--ink-2)} .b .t{height:24px;background:var(--paper-3);border-radius:4px;overflow:hidden}
  .b .f{display:block;height:100%;background:#9AA1B5;border-radius:4px} .b .f.hl{background:var(--accent)}
  .b .v{font-weight:700;text-align:right}
  .card .src{font-size:18px;color:var(--ink-3)}
  .og{width:1200px;height:630px;padding:52px 72px;display:flex;flex-direction:column;justify-content:space-between;font-family:var(--font-ui);color:var(--ink);background:linear-gradient(180deg,#fff 0%,#F6F7FB 100%)}
  .og .top{display:flex;justify-content:space-between;align-items:center}
  .og .brand{display:flex;align-items:center;gap:12px;font-family:var(--font-display);font-weight:800;font-size:28px}
  .og .dot{width:14px;height:14px;border-radius:50%;background:var(--accent)}
  .og .kick{font-size:18px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
  .og h1{font-family:var(--font-display);font-weight:800;font-size:58px;line-height:1.05;letter-spacing:-.03em;max-width:1050px}
  .og .sub{font-size:24px;line-height:1.4;color:var(--ink-2);margin-top:14px;max-width:1050px}`;
  return { banner, card, og, css };
}
