// Chart markup for the keyword-stuffed business name study. Shared by the article
// (rendered inline, responsive) and scripts/research/export-keyword-names-images.mjs
// (rendered at 1200px for the PNG downloads), so the page and the files never disagree.
// Every value comes from keyword-stuffed-business-name-statistics.json.
import data from './keyword-stuffed-business-name-statistics.json' with { type: 'json' };

export const D = data;
export const SLUG = data.slug;
export const SITE_URL = 'https://onwardcraft.com';
export const PAGE_URL = `${SITE_URL}/blog/${SLUG}/`;
export const ASSET_DIR = `/research/${SLUG}`;
export const STUDY_NAME = 'Keyword-Stuffed Business Name Study';

export const R = (id) => {
  const r = data.rows[id];
  if (!r) throw new Error(`results.csv row ${id} missing from data file`);
  return r;
};
export const int = (v) => Number(v).toLocaleString('en-US');
// Shares are stored to two decimals; show at least one decimal (13.0, 4.31, 0.1).
export const pct = (v) => {
  const s = Number(v).toFixed(2);
  return s.endsWith('0') ? s.slice(0, -1) : s;
};
export const ratio = (a, b) => (a / b).toFixed(1);

const SOURCE = `Source: ${STUDY_NAME} · onwardcraft.com · Overture Maps Places ${data.release}`;

function bars(rows, { max, highlight = () => false, muted = () => false, value, note }) {
  return `<ol class="kc-bars">${rows
    .map((r) => {
      const w = max > 0 ? Math.max((r.v / max) * 100, r.v > 0 ? 0.8 : 0) : 0;
      const cls = highlight(r) ? ' is-hl' : muted(r) ? ' is-muted' : '';
      return `<li class="kc-bar${cls}"><span class="kc-bar__label">${r.label}</span><span class="kc-bar__track"><span class="kc-bar__fill" style="width:${w.toFixed(2)}%"></span></span><span class="kc-bar__value">${value(r)}${note ? `<span class="kc-bar__note">${note(r)}</span>` : ''}</span></li>`;
    })
    .join('')}</ol>`;
}

function frame({ id, title, sub, body, foot = '' }) {
  return `<div class="kc-chart" id="${id}"><p class="kc-chart__title">${title}</p><p class="kc-chart__sub">${sub}</p>${body}${foot ? `<p class="kc-chart__foot">${foot}</p>` : ''}<p class="kc-chart__source">${SOURCE}</p></div>`;
}

const lg = R('07-51');
const core = R('07-52');

export const charts = [
  {
    id: 'chart-pooled',
    file: `${SLUG}-1-locksmith-garage-door-vs-other-trades.png`,
    title: `Locksmith and garage-door listings use keyword-style names ${ratio(lg.value, core.value)} times as often as other trades`,
    alt: `Bar chart: ${pct(lg.value)}% of locksmith and garage-door listings have keyword-style names vs ${pct(core.value)}% in four other trades`,
    html() {
      return frame({
        id: this.id,
        title: this.title,
        sub: `Share of open US listings whose name is only a service plus a place. ${int(lg.n)} locksmith and garage-door listings; ${int(core.n)} plumbing, HVAC, roofing and electrical listings.`,
        body: bars(
          [
            { label: 'Locksmith + garage door', v: lg.value, f: lg.flagged, n: lg.n, hl: true },
            { label: 'Plumbing, HVAC, roofing, electrical', v: core.value, f: core.flagged, n: core.n },
          ],
          { max: lg.value, highlight: (r) => r.hl, value: (r) => `${pct(r.v)}%`, note: (r) => `${int(r.f)} of ${int(r.n)}` },
        ),
      });
    },
  },
  {
    id: 'chart-trades',
    file: `${SLUG}-2-share-by-trade.png`,
    title: 'Garage door service has the highest share of keyword-style names of the eight trades',
    alt: `Bar chart of keyword-style name share by trade: garage door ${pct(data.trades[0].share)}%, locksmith ${pct(data.trades[1].share)}%, electrician lowest`,
    html() {
      const t = data.trades;
      return frame({
        id: this.id,
        title: this.title,
        sub: `Share of open US listings in each trade with a keyword-style name (tier A), n = ${int(R('07-93').value)} listings in total.`,
        body: bars(
          t.map((x) => ({ label: x.label, v: x.share, f: x.flagged, n: x.n, key: x.key })),
          {
            max: t[0].share,
            highlight: (r) => r.key === 'garage_door_service' || r.key === 'key_and_locksmith',
            value: (r) => `${pct(r.v)}%`,
            note: (r) => `${int(r.f)} of ${int(r.n)}`,
          },
        ),
      });
    },
  },
  {
    id: 'chart-states',
    file: `${SLUG}-3-share-by-state.png`,
    title: `Texas leads the US for keyword-style locksmith and garage-door names at ${pct(R('07-53').value)}%`,
    alt: `Bar chart by state: Texas ${pct(R('07-53').value)}%, Arizona ${pct(R('07-54').value)}%, Utah ${pct(R('07-55').value)}% of locksmith and garage-door listings`,
    html() {
      const s = data.states;
      return frame({
        id: this.id,
        title: this.title,
        sub: `Share of locksmith and garage-door listings with a keyword-style name, ${s.length} states with at least 500 such listings.`,
        body: bars(
          s.map((x) => ({ label: `${x.name}${x.ambiguous ? ' †' : ''}`, v: x.share, f: x.flagged, n: x.n, code: x.code, amb: x.ambiguous })),
          {
            max: s[0].share,
            highlight: (r) => r.code === 'TX' || r.code === 'AZ',
            muted: (r) => r.amb,
            value: (r) => `${pct(r.v)}%`,
            note: (r) => `${int(r.f)} of ${int(r.n)}`,
          },
        ),
        foot: '† The two-letter code for this state is also a common word or company suffix (such as CO, IN, OR, PA, OH, LA, OK, AL, MA), so the rule did not read it as a state code. These states are under-counted; do not read their position as low.',
      });
    },
  },
  {
    id: 'chart-cities',
    file: `${SLUG}-4-top-cities.png`,
    title: 'San Antonio and Houston have the most keyword-style locksmith and garage-door listings',
    alt: `Table of top 10 cities by keyword-style locksmith and garage-door listings: San Antonio ${int(R('07-82').value)}, Houston ${int(R('07-83').value)}`,
    html() {
      const c = data.cities;
      const rows = c
        .map((x, i) => `<tr${i < 2 ? ' class="is-hl"' : ''}><td>${i + 1}</td><td>${x.city}</td><td class="num">${int(x.count)}</td><td class="num">${int(x.n)}</td></tr>`)
        .join('');
      return frame({
        id: this.id,
        title: this.title,
        sub: 'Locksmith and garage-door listings with a keyword-style name, and all locksmith and garage-door listings, by the city recorded in the listing. Top 10 cities by count.',
        body: `<table class="kc-table"><thead><tr><th>#</th><th>City</th><th class="num">Keyword-style</th><th class="num">All listings</th></tr></thead><tbody>${rows}</tbody></table>`,
      });
    },
  },
  {
    id: 'chart-nearme',
    file: `${SLUG}-5-near-me-in-business-names.png`,
    title: `"Near me" appears in the names of ${int(R('07-29').value)} locksmith listings`,
    alt: `Bar chart of listings with "near me" in the business name: locksmith ${int(R('07-29').value)}, plumbing ${int(R('07-34').value)}, roofing ${int(R('07-39').value)}`,
    html() {
      const t = [...data.trades].sort((a, b) => b.nearMe - a.nearMe);
      return frame({
        id: this.id,
        title: this.title,
        sub: 'Number of open US listings whose business name contains the phrase "near me", by trade.',
        body: bars(
          t.map((x) => ({ label: x.label, v: x.nearMe, key: x.key })),
          { max: t[0].nearMe, highlight: (r) => r.key === 'key_and_locksmith', value: (r) => int(r.v) },
        ),
      });
    },
  },
  {
    id: 'chart-repeat',
    file: `${SLUG}-6-one-name-1445-cities.png`,
    title: `One brand-less garage-door name appears in ${int(R('07-41').value)} US cities`,
    alt: `Stat card: one generic garage-door business name appears in ${int(R('07-41').value)} distinct US cities in open listing data`,
    html() {
      return frame({
        id: this.id,
        title: this.title,
        sub: 'Distinct US cities in which the same exact garage-door listing name appears. The name is not on our list of franchise brands; we do not publish it.',
        body: `<div class="kc-big"><span class="kc-big__num">${int(R('07-41').value)}</span><span class="kc-big__label">cities share one generic garage-door listing name</span></div>`,
      });
    },
  },
  {
    id: 'chart-rule',
    file: `${SLUG}-7-how-names-were-classified.png`,
    title: 'How the study classified a listing name',
    alt: 'Diagram: service-plus-place names counted, city-plus-trade names reported apart, brand names never counted',
    html() {
      const col = (cls, head, verdict, items, text) =>
        `<div class="kc-rule__col ${cls}"><p class="kc-rule__head">${head}</p><p class="kc-rule__verdict">${verdict}</p><ul>${items.map((i) => `<li><code>${i}</code></li>`).join('')}</ul><p class="kc-rule__text">${text}</p></div>`;
      return frame({
        id: this.id,
        title: this.title,
        sub: 'Example names are invented patterns, not real listings. "Anytown" stands for the listing\u2019s own city.',
        body: `<div class="kc-rule">${col('is-a', 'Tier A', 'Counted in the headline', ['Locksmith Anytown TX', 'Garage Door Repair Anytown TX', 'Cheap Locksmith Near Me'], 'Nothing distinctive left after removing the service, the place and generic words, and the name carries a state or starts with the service.')}${col('is-b', 'Tier B', 'Reported separately', ['Anytown Plumbing', 'Anytown Garage Door'], 'City plus trade. Often a genuine legal name, so it is not in the headline figure.')}${col('is-c', 'Brand', 'Never counted', ['Smith &amp; Sons Locksmith', 'Franchise and chain brands'], 'A distinctive word remains, or the name is a franchise or chain brand.')}</div>`,
      });
    },
  },
];

export const chartCss = `
.kc-chart{font-family:var(--font-ui,'Inter',sans-serif);background:#fff;border:1px solid var(--rule,#E6E8F0);border-radius:var(--radius,10px);padding:22px 22px 16px;margin:0;color:var(--ink,#0E1220)}
.kc-chart .kc-chart__title{font-family:var(--font-display,'Plus Jakarta Sans',sans-serif);font-weight:700;font-size:19px;line-height:1.3;letter-spacing:-0.01em;margin:0 0 6px;color:var(--ink,#0E1220)}
.kc-chart .kc-chart__sub{font-size:14px;line-height:1.5;color:var(--ink-3,#6B7387);margin:0 0 18px}
.kc-chart .kc-chart__foot{font-size:14px;line-height:1.5;color:var(--ink-3,#6B7387);margin:14px 0 0}
.kc-chart .kc-chart__source{font-size:14px;line-height:1.4;color:var(--ink-3,#6B7387);margin:14px 0 0;padding-top:10px;border-top:1px solid var(--rule,#E6E8F0)}
.kc-chart .kc-bars{list-style:none;margin:0;padding:0;display:grid;gap:9px}
.kc-chart .kc-bar{display:grid;grid-template-columns:minmax(120px,34%) 1fr 124px;align-items:center;gap:12px;margin:0!important}
.kc-chart .kc-bar__label{font-size:14px;line-height:1.3;color:var(--ink-2,#3C4256)}
.kc-chart .kc-bar__track{height:18px;background:var(--paper-2,#F6F7FB);border-radius:3px;overflow:hidden}
.kc-chart .kc-bar__fill{display:block;height:100%;background:#9AA1B5;border-radius:3px}
.kc-chart .kc-bar.is-hl .kc-bar__fill{background:var(--accent,#5B33EF)}
.kc-chart .kc-bar.is-hl .kc-bar__label{color:var(--ink,#0E1220);font-weight:600}
.kc-chart .kc-bar.is-muted .kc-bar__fill{background:repeating-linear-gradient(135deg,#C9CDDA 0 4px,#E6E8F0 4px 8px)}
.kc-chart .kc-bar__value{font-size:14px;font-weight:700;color:var(--ink,#0E1220);text-align:right;min-width:52px;font-variant-numeric:tabular-nums}
.kc-chart .kc-bar__note{display:block;font-size:14px;font-weight:500;color:var(--ink-3,#6B7387);white-space:nowrap}
.kc-chart .kc-table{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}
.kc-chart .kc-table th{text-align:left;padding:10px 12px;background:var(--ink,#0E1220);color:#fff;font-size:14px;font-weight:700;letter-spacing:0;text-transform:none}
.kc-chart .kc-table td{padding:10px 12px;border-bottom:1px solid var(--rule,#E6E8F0);color:var(--ink-2,#3C4256)}
.kc-chart .kc-table .num{text-align:right}
.kc-chart .kc-table tr.is-hl td{background:var(--accent-soft,#EFEAFE);color:var(--ink,#0E1220);font-weight:600}
.kc-chart .kc-big{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:10px 0 4px}
.kc-chart .kc-big__num{font-family:var(--font-display,'Plus Jakarta Sans',sans-serif);font-weight:800;font-size:72px;line-height:1;letter-spacing:-0.03em;color:var(--accent,#5B33EF)}
.kc-chart .kc-big__label{font-size:17px;line-height:1.4;color:var(--ink-2,#3C4256)}
.kc-chart .kc-rule{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.kc-chart .kc-rule__col{border:1px solid var(--rule,#E6E8F0);border-top:4px solid #9AA1B5;border-radius:8px;padding:14px;background:var(--paper-2,#F6F7FB)}
.kc-chart .kc-rule__col.is-a{border-top-color:var(--accent,#5B33EF)}
.kc-chart .kc-rule__col.is-c{border-top-color:#CFD3E2}
.kc-chart .kc-rule__head{font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3,#6B7387);margin:0 0 4px}
.kc-chart .kc-rule__verdict{font-family:var(--font-display,'Plus Jakarta Sans',sans-serif);font-weight:700;font-size:16px;margin:0 0 10px;color:var(--ink,#0E1220)}
.kc-chart .kc-rule ul{list-style:none;margin:0 0 10px;padding:0;display:grid;gap:6px}
.kc-chart .kc-rule li{margin:0}
.kc-chart .kc-rule code{display:inline-block;font-family:ui-monospace,'SF Mono',Menlo,monospace;font-size:14px;background:#fff;border:1px solid var(--rule,#E6E8F0);border-radius:4px;padding:3px 7px;color:var(--ink,#0E1220)}
.kc-chart .kc-rule__text{font-size:14px;line-height:1.5;color:var(--ink-2,#3C4256);margin:0}
@media (max-width:640px){
 .kc-chart{padding:16px 14px 12px}
 .kc-chart .kc-chart__title{font-size:17px}
 .kc-chart .kc-bar{grid-template-columns:1fr 118px;gap:4px 10px}
 .kc-chart .kc-bar__label{grid-column:1/-1}
 .kc-chart .kc-bar__track{grid-column:1}
 .kc-chart .kc-rule{grid-template-columns:1fr}
 .kc-chart .kc-table th,.kc-chart .kc-table td{padding:8px 8px}
 .kc-chart .kc-table th{font-size:14px}
 .kc-chart .kc-big__num{font-size:56px}
}
`;
