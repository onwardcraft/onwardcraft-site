// Charts for the Spanish-language contractor website study. Values come from results.csv (verified rows 03-V*).
import data from './spanish-contractor-website-statistics.json' with { type: 'json' };
import { chartCss, SITE_URL, int, pct, makeR, bars, table, framer, featureArt, TRADE } from '../oc-study-kit.mjs';
export { chartCss, int, pct };
export const D = data;
export const SLUG = data.slug;
export const PAGE_URL = `${SITE_URL}/blog/${SLUG}/`;
export const ASSET_DIR = `/research/${SLUG}`;
export const STUDY_NAME = 'Spanish-Language Contractor Website Study';
export const R = makeR(data);
const v = R('03-V01'), acs = R('03-A01');
const frame = framer(`Source: ${STUDY_NAME} · onwardcraft.com · ${int(v.n)} US contractor websites, crawled ${data.crawled}`);
const STATE = { 'US-CA': 'California', 'US-FL': 'Florida', 'US-TX': 'Texas', 'US-MA': 'Massachusetts', 'US-NJ': 'New Jersey', 'US-OH': 'Ohio', 'US-PA': 'Pennsylvania', 'US-GA': 'Georgia', 'US-NY': 'New York', 'US-IL': 'Illinois' };
const rows = (m) => Object.values(data.rows).filter((r) => r.metric === m);
export const states = rows('spanish_offer_verified_by_state').map((r) => ({ label: STATE[r.segment], v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v || a.label.localeCompare(b.label));
export const trades = rows('spanish_offer_verified').filter((r) => r.segment !== 'all').map((r) => ({ label: TRADE[r.segment], v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
export const grp = Object.fromEntries(rows('spanish_offer_verified_group').map((r) => [r.segment, r]));
const pv = (r) => `${pct(r.v)}%`;
const note = (r) => `${int(r.c)} of ${int(r.n)}`;
export const charts = [
  { id: 'chart-headline', file: `${SLUG}-1-contractor-websites-offering-spanish.png`,
    title: `${pct(v.value)}% of contractor websites offer Spanish; ${pct(acs.value)}% of US residents speak it at home`,
    alt: `${pct(v.value)}% of ${int(v.n)} contractor websites offer Spanish vs ${pct(acs.value)}% of US residents who speak Spanish at home`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Contractor websites with a Spanish page, language switch or "se habla español" line, next to the share of US residents aged 5+ who speak Spanish at home (Census ACS 2024 5-year).', body: bars([{ label: 'US residents who speak Spanish at home', v: acs.value, t: '' }, { label: 'Contractor websites offering Spanish', v: v.value, c: v.count, n: v.n, hl: true }], { max: acs.value, highlight: (r) => r.hl, value: pv, note: (r) => (r.n ? note(r) : 'Census ACS') }) }); } },
  { id: 'chart-region', file: `${SLUG}-2-high-spanish-states-vs-rest.png`,
    title: `In TX, CA, FL, AZ and NM, ${pct(grp.TX_CA_FL_AZ_NM.value)}% offer Spanish; elsewhere ${pct(grp.other_states.value)}%`,
    alt: `Bar chart: ${pct(grp.TX_CA_FL_AZ_NM.value)}% in five high-Spanish states vs ${pct(grp.other_states.value)}% elsewhere`,
    html() { const r = [{ label: 'Texas, California, Florida, Arizona, New Mexico', v: grp.TX_CA_FL_AZ_NM.value, c: grp.TX_CA_FL_AZ_NM.count, n: grp.TX_CA_FL_AZ_NM.n, hl: true }, { label: 'All other states', v: grp.other_states.value, c: grp.other_states.count, n: grp.other_states.n }]; return frame({ id: this.id, title: this.title, sub: 'Share of coded contractor websites offering Spanish, national random sample.', body: bars(r, { max: r[0].v, highlight: (x) => x.hl, value: pv, note }) }); } },
  { id: 'chart-states', file: `${SLUG}-3-spanish-contractor-websites-by-state.png`,
    title: `California (${pct(states[0].v)}%) and Texas (${pct(states[1].v)}%) lead; New York and Ohio had none`,
    alt: `Bar chart by state: California ${pct(states[0].v)}%, Texas ${pct(states[1].v)}%, New York and Ohio 0%`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded contractor websites offering Spanish, states with at least 100 coded sites.', body: bars(states, { max: states[0].v, highlight: (x) => x.key === 'US-CA' || x.key === 'US-TX', value: pv, note }) }); } },
  { id: 'chart-trades', file: `${SLUG}-4-spanish-websites-by-trade.png`,
    title: `Roofing websites offer Spanish most often (${pct(trades[0].v)}%)`,
    alt: `Bar chart by trade: roofing ${pct(trades[0].v)}%, electrical ${pct(trades[trades.length - 1].v)}% offer Spanish`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded websites in each trade offering Spanish.', body: bars(trades, { max: trades[0].v, highlight: (x) => x.key === 'roofing', value: pv, note }) }); } },
  { id: 'chart-check', file: `${SLUG}-5-how-spanish-was-detected.png`,
    title: `${int(v.count)} of ${int(R('03-C07').count)} rule matches were real Spanish offers`,
    alt: `Table: ${int(R('03-C07').count)} rule matches, ${int(v.count)} confirmed by hand`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Every site the rule flagged was read by hand; false matches were removed before any figure was computed.', body: table(['Step', 'Websites'], [['Coded contractor websites', int(v.n)], ['Matched the Spanish rule', int(R('03-C07').count)], ['False matches removed', int(R('03-C07').count - v.count)], ['Confirmed Spanish offer', int(v.count)]], (r, i) => i === 3) }); } },
];
export const art = featureArt({
  kicker: 'Original research · Contractor websites',
  title: 'Spanish-Language Contractor Website Statistics',
  sub: `We read ${int(v.n)} US contractor websites to see how many offer Spanish.`,
  big: `${pct(v.value)}%`, bigLabel: 'of contractor websites offer Spanish',
  compare: [{ label: 'US residents who speak Spanish at home', v: acs.value, text: `${pct(acs.value)}%` }, { label: 'Contractor websites offering Spanish', v: v.value, text: `${pct(v.value)}%`, hl: true }],
  source: `Source: ${STUDY_NAME} · onwardcraft.com · ${int(v.n)} websites, ${data.crawled}; Census ACS 2024`,
});
