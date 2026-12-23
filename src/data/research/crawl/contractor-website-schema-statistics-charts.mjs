// Charts for the contractor website schema study. Values come from results.csv (rows 10-C*).
import data from './contractor-website-schema-statistics.json' with { type: 'json' };
import { chartCss, SITE_URL, int, pct, makeR, bars, framer, featureArt, TRADE } from '../oc-study-kit.mjs';
export { chartCss, int, pct };
export const D = data;
export const SLUG = data.slug;
export const PAGE_URL = `${SITE_URL}/blog/${SLUG}/`;
export const ASSET_DIR = `/research/${SLUG}`;
export const STUDY_NAME = 'Contractor Website Schema Study';
export const R = makeR(data);
const rows = (m) => Object.values(data.rows).filter((r) => r.metric === m);
const one = (m) => rows(m).find((r) => r.segment === 'all');
export const lb = one('schema_localbusiness'), jl = one('jsonld'), any = one('schema_any'), rating = one('schema_has_rating'), vp = one('viewport'), https = one('https');
const frame = framer(`Source: ${STUDY_NAME} · onwardcraft.com · ${int(lb.n)} US contractor websites, crawled ${data.crawled}`);
const byTrade = (m) => rows(m).filter((r) => r.segment !== 'all').map((r) => ({ label: TRADE[r.segment], v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
export const lbTrades = byTrade('schema_localbusiness');
export const ratingTrades = byTrade('schema_has_rating');
const pv = (r) => `${pct(r.v)}%`;
const note = (r) => `${int(r.c)} of ${int(r.n)}`;
const mk = (label, r, hl) => ({ label, v: r.value, c: r.count, n: r.n, hl });
export const charts = [
  { id: 'chart-types', file: `${SLUG}-1-contractor-website-structured-data-share.png`,
    title: `${pct(lb.value)}% of contractor websites use LocalBusiness schema`,
    alt: `Bar chart: any schema ${pct(any.value)}%, JSON-LD ${pct(jl.value)}%, LocalBusiness ${pct(lb.value)}%, rating ${pct(rating.value)}%`,
    html() { const r = [mk('Any structured data', any), mk('JSON-LD block', jl), mk('LocalBusiness-type schema', lb, true), mk('Rating in schema', rating)]; return frame({ id: this.id, title: this.title, sub: 'Share of coded US plumbing, HVAC, roofing and electrical homepages with each kind of structured data.', body: bars(r, { max: any.value, highlight: (x) => x.hl, value: pv, note }) }); } },
  { id: 'chart-trades', file: `${SLUG}-2-localbusiness-schema-by-trade.png`,
    title: `Plumbing sites use LocalBusiness schema most (${pct(lbTrades[0].v)}%); electrical least`,
    alt: `Bar chart by trade: LocalBusiness schema, plumbing ${pct(lbTrades[0].v)}%, electrical ${pct(lbTrades[lbTrades.length - 1].v)}%`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded homepages in each trade with LocalBusiness-type schema.', body: bars(lbTrades, { max: lbTrades[0].v, highlight: (x) => x.key === lbTrades[0].key, value: pv, note }) }); } },
  { id: 'chart-rating', file: `${SLUG}-3-rating-schema-by-trade.png`,
    title: `Only ${pct(rating.value)}% of contractor homepages carry rating markup`,
    alt: `Bar chart by trade: rating markup in schema, highest ${pct(ratingTrades[0].v)}%, electrical ${pct(ratingTrades[ratingTrades.length - 1].v)}%`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded homepages in each trade with AggregateRating data in their schema.', body: bars(ratingTrades, { max: ratingTrades[0].v, highlight: (x) => x.key === ratingTrades[0].key, value: pv, note }) }); } },
  { id: 'chart-basics', file: `${SLUG}-4-https-and-mobile-viewport.png`,
    title: `${pct(https.value)}% use HTTPS and ${pct(vp.value)}% declare a mobile viewport`,
    alt: `Bar chart: HTTPS ${pct(https.value)}%, mobile viewport ${pct(vp.value)}%, LocalBusiness schema ${pct(lb.value)}%`,
    html() { const r = [mk('Mobile viewport tag', vp), mk('Served over HTTPS', https), mk('LocalBusiness-type schema', lb, true)]; return frame({ id: this.id, title: this.title, sub: 'Basic technical signals on the same coded homepages, for comparison.', body: bars(r, { max: 100, highlight: (x) => x.hl, value: pv, note }) }); } },
];
export const art = featureArt({
  kicker: 'Original research · Contractor websites',
  title: 'Contractor Website Schema Statistics',
  sub: `We read the structured data on ${int(lb.n)} US contractor homepages.`,
  big: `${pct(lb.value)}%`, bigLabel: 'use LocalBusiness schema',
  compare: [{ label: 'Any structured data', v: any.value, text: `${pct(any.value)}%` }, { label: 'LocalBusiness schema', v: lb.value, text: `${pct(lb.value)}%`, hl: true }],
  source: `Source: ${STUDY_NAME} · onwardcraft.com · ${int(lb.n)} websites, ${data.crawled}`,
});
