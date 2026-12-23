// Charts for the contractor website copyright-year study. Values come from results.csv (rows 08-C*).
import data from './contractor-website-copyright-year-statistics.json' with { type: 'json' };
import { chartCss, SITE_URL, int, pct, makeR, bars, framer, featureArt, TRADE } from '../oc-study-kit.mjs';
export { chartCss, int, pct };
export const D = data;
export const SLUG = data.slug;
export const PAGE_URL = `${SITE_URL}/blog/${SLUG}/`;
export const ASSET_DIR = `/research/${SLUG}`;
export const STUDY_NAME = 'Contractor Website Copyright Year Study';
export const R = makeR(data);
const rows = (m) => Object.values(data.rows).filter((r) => r.metric === m);
const one = (m, seg = 'all') => rows(m).find((r) => r.segment === seg);
export const has = one('has_copyright_year'), cur = one('copyright_current_2026_or_later'), y25 = one('copyright_2025'), old = one('copyright_2024_or_earlier'), y22 = one('copyright_2022_or_earlier'), y19 = one('copyright_2019_or_earlier');
const frame = framer(`Source: ${STUDY_NAME} · onwardcraft.com · ${int(old.n)} US contractor websites showing a copyright year, crawled ${data.crawled}`);
const byTrade = (m) => rows(m).filter((r) => r.segment !== 'all').map((r) => ({ label: TRADE[r.segment], v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
export const oldTrades = byTrade('copyright_2024_or_earlier');
export const y19Trades = byTrade('copyright_2019_or_earlier');
export const years = rows('copyright_year_dist').filter((r) => +r.segment >= 2017 && +r.segment <= 2026).map((r) => ({ label: r.segment, v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.key - a.key);
const pv = (r) => `${pct(r.v)}%`;
const note = (r) => `${int(r.c)} of ${int(r.n)}`;
export const charts = [
  { id: 'chart-buckets', file: `${SLUG}-1-contractor-website-copyright-year-share.png`,
    title: `${pct(old.value)}% of contractor websites show a copyright year of 2024 or earlier`,
    alt: `Bar chart: ${pct(cur.value)}% show 2026, ${pct(y25.value)}% 2025, ${pct(old.value)}% 2024 or earlier, of ${int(old.n)} sites`,
    html() { const r = [{ label: '2026 or later', v: cur.value, c: cur.count, n: cur.n }, { label: '2025', v: y25.value, c: y25.count, n: y25.n }, { label: '2024 or earlier', v: old.value, c: old.count, n: old.n, hl: true }]; return frame({ id: this.id, title: this.title, sub: 'Latest year in the footer copyright line, among coded contractor websites that show one.', body: bars(r, { max: cur.value, highlight: (x) => x.hl, value: pv, note }) }); } },
  { id: 'chart-years', file: `${SLUG}-2-copyright-year-distribution.png`,
    title: `${pct(y19.value)}% still show 2019 or earlier`,
    alt: `Bar chart of copyright years 2017 to 2026; ${pct(y19.value)}% of sites show 2019 or earlier`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of sites by footer copyright year, 2017 to 2026. Earlier years are in the CSV.', body: bars(years, { max: years[0].v, highlight: (x) => +x.key <= 2024, value: pv, note }) }); } },
  { id: 'chart-trades', file: `${SLUG}-3-stale-copyright-year-by-trade.png`,
    title: `Electrical websites are most likely to show 2024 or earlier (${pct(oldTrades[0].v)}%)`,
    alt: `Bar chart by trade: electrical ${pct(oldTrades[0].v)}% show a copyright year of 2024 or earlier`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of sites in each trade whose latest copyright year is 2024 or earlier.', body: bars(oldTrades, { max: oldTrades[0].v, highlight: (x) => x.key === oldTrades[0].key, value: pv, note }) }); } },
  { id: 'chart-trades19', file: `${SLUG}-4-copyright-2019-or-earlier-by-trade.png`,
    title: `${pct(y19Trades[0].v)}% of ${y19Trades[0].label.toLowerCase()} sites show 2019 or earlier`,
    alt: `Bar chart by trade: share showing a copyright year of 2019 or earlier, highest ${pct(y19Trades[0].v)}%`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of sites in each trade whose latest copyright year is 2019 or earlier.', body: bars(y19Trades, { max: y19Trades[0].v, highlight: (x) => x.key === y19Trades[0].key, value: pv, note }) }); } },
];
export const art = featureArt({
  kicker: 'Original research · Contractor websites',
  title: 'Contractor Website Copyright Year Statistics',
  sub: `We read the footer year on ${int(old.n)} US contractor websites.`,
  big: `${pct(old.value)}%`, bigLabel: 'show a copyright year of 2024 or earlier',
  compare: [{ label: '2026 or later', v: cur.value, text: `${pct(cur.value)}%` }, { label: '2024 or earlier', v: old.value, text: `${pct(old.value)}%`, hl: true }],
  source: `Source: ${STUDY_NAME} · onwardcraft.com · ${int(old.n)} websites, ${data.crawled}`,
});
