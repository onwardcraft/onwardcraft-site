// Charts for the contractor website accessibility study. Values come from results.csv (rows 04-A*), axe-core scan of 2026-12-24.
import data from './contractor-website-accessibility-statistics.json' with { type: 'json' };
import { chartCss, SITE_URL, int, pct, makeR, bars, framer, featureArt, TRADE } from '../oc-study-kit.mjs';
export { chartCss, int, pct };
export const D = data;
export const SLUG = data.slug;
export const SCANNED = '2026-12-24';
export const PAGE_URL = `${SITE_URL}/blog/${SLUG}/`;
export const ASSET_DIR = `/research/${SLUG}`;
export const STUDY_NAME = 'Contractor Website Accessibility Study';
export const R = makeR(data);
const rows = (m) => Object.values(data.rows).filter((r) => r.metric === m);
export const fail = rows('any_wcag_violation').find((r) => r.segment === 'all');
export const scanned = R('04-A02'), attempted = R('04-A01');
const frame = framer(`Source: ${STUDY_NAME} · onwardcraft.com · ${int(fail.n)} US contractor homepages, axe-core scan ${SCANNED}`);
export const RULE = { 'color-contrast': 'Low colour contrast', 'link-name': 'Links with no readable name', 'image-alt': 'Images with no alt text', 'frame-title': 'Embedded frames with no title', 'link-in-text-block': 'Links not distinguishable in text', 'meta-viewport': 'Zoom blocked or limited on mobile', 'role-img-alt': 'Image roles with no text', 'nested-interactive': 'Nested interactive controls', 'button-name': 'Buttons with no readable name', 'html-has-lang': 'Page language not set' };
export const rules = rows('rule_share').map((r) => ({ label: RULE[r.segment] || r.segment, v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
export const trades = rows('any_wcag_violation').filter((r) => r.segment !== 'all').map((r) => ({ label: TRADE[r.segment], v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
const STATE = { 'US-CA': 'California', 'US-FL': 'Florida', 'US-TX': 'Texas', 'US-PA': 'Pennsylvania', 'US-IL': 'Illinois', 'US-NY': 'New York', 'US-OH': 'Ohio' };
export const states = rows('serious_or_critical_by_state').map((r) => ({ label: STATE[r.segment], v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
const pv = (r) => `${pct(r.v)}%`;
const note = (r) => `${int(r.c)} of ${int(r.n)}`;
export const charts = [
  { id: 'chart-fail', file: `${SLUG}-1-contractor-websites-failing-wcag-checks.png`,
    title: `${pct(fail.value)}% of contractor homepages fail an automated accessibility check`,
    alt: `Bar chart: ${pct(fail.value)}% of ${int(fail.n)} contractor homepages fail at least one WCAG A/AA check`,
    html() { const r = [{ label: 'At least one WCAG A/AA failure', v: fail.value, c: fail.count, n: fail.n, hl: true }, { label: 'No failure detected', v: +(100 - fail.value).toFixed(2), c: fail.n - fail.count, n: fail.n }]; return frame({ id: this.id, title: this.title, sub: 'axe-core automated scan of each homepage against WCAG 2.0 and 2.1 level A and AA rules.', body: bars(r, { max: 100, highlight: (x) => x.hl, value: pv, note }) }); } },
  { id: 'chart-rules', file: `${SLUG}-2-most-common-accessibility-errors.png`,
    title: `Low colour contrast is the most common failure (${pct(rules[0].v)}% of sites)`,
    alt: `Bar chart of top accessibility failures: contrast ${pct(rules[0].v)}%, link names ${pct(rules[1].v)}%, image alt ${pct(rules[2].v)}%`,
    html() { const top = rules.slice(0, 7); return frame({ id: this.id, title: this.title, sub: 'Share of scanned homepages failing each axe-core rule. Seven most common rules.', body: bars(top, { max: top[0].v, highlight: (x) => x === top[0], value: pv, note }) }); } },
  { id: 'chart-trades', file: `${SLUG}-3-accessibility-failures-by-trade.png`,
    title: `Every trade is above 80%; HVAC highest (${pct(trades[0].v)}%)`,
    alt: `Bar chart by trade: HVAC ${pct(trades[0].v)}%, electrical ${pct(trades[trades.length - 1].v)}% fail an accessibility check`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of scanned homepages in each trade with at least one WCAG A/AA failure.', body: bars(trades, { max: 100, highlight: (x) => x.key === trades[0].key, value: pv, note }) }); } },
  { id: 'chart-states', file: `${SLUG}-4-accessibility-failures-by-state.png`,
    title: `California has the highest failure rate (${pct(states[0].v)}%) of seven large states`,
    alt: `Bar chart by state: California ${pct(states[0].v)}%, Ohio ${pct(states[states.length - 1].v)}% fail an accessibility check`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of scanned homepages with at least one WCAG A/AA failure. States with 100+ scanned sites.', body: bars(states, { max: 100, highlight: (x) => x.key === 'US-CA', value: pv, note }) }); } },
];
export const art = featureArt({
  kicker: 'Original research · Contractor websites',
  title: 'Contractor Website Accessibility Statistics',
  sub: `We scanned ${int(fail.n)} US contractor homepages with an automated accessibility checker.`,
  big: `${pct(fail.value)}%`, bigLabel: 'fail at least one WCAG A/AA check',
  compare: [{ label: 'Fail at least one check', v: fail.value, text: `${pct(fail.value)}%`, hl: true }, { label: 'Low colour contrast', v: rules[0].v, text: `${pct(rules[0].v)}%` }],
  source: `Source: ${STUDY_NAME} · onwardcraft.com · ${int(fail.n)} homepages, ${SCANNED}`,
});
