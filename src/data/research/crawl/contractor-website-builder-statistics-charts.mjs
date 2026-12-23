// Charts for the contractor website builder study. Values come from results.csv (rows 09-C*, 09-X*).
import data from './contractor-website-builder-statistics.json' with { type: 'json' };
import { chartCss, SITE_URL, int, pct, makeR, bars, framer, featureArt, TRADE } from '../oc-study-kit.mjs';
export { chartCss, int, pct };
export const D = data;
export const SLUG = data.slug;
export const PAGE_URL = `${SITE_URL}/blog/${SLUG}/`;
export const ASSET_DIR = `/research/${SLUG}`;
export const STUDY_NAME = 'Contractor Website Builder Study';
export const R = makeR(data);
const rows = (m) => Object.values(data.rows).filter((r) => r.metric === m);
const wp = R('09-C07');
const frame = framer(`Source: ${STUDY_NAME} · onwardcraft.com · ${int(wp.n)} US contractor websites, crawled ${data.crawled}`);
export const platforms = rows('cms_share').map((r) => ({ label: r.segment, v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
export const BUILDERS = ['Duda', 'Wix', 'GoDaddy Website Builder', 'Squarespace', 'Webflow', 'Weebly/Square Online'];
const bl = platforms.filter((p) => BUILDERS.includes(p.key));
export const builders = { v: +bl.reduce((s, p) => s + p.v, 0).toFixed(2), c: bl.reduce((s, p) => s + p.c, 0), n: wp.n };
export const wpTrades = rows('cms_share_by_trade').filter((r) => r.segment.endsWith('|WordPress')).map((r) => ({ label: TRADE[r.segment.split('|')[0]], v: r.value, c: r.count, n: r.n, key: r.segment.split('|')[0] })).sort((a, b) => b.v - a.v);
const by = (m) => rows(m).map((r) => ({ label: r.segment, v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
export const schemaBy = by('schema_localbusiness_by_cms');
export const viewportBy = by('viewport_by_cms').sort((a, b) => a.v - b.v);
const pv = (r) => `${pct(r.v)}%`;
const note = (r) => `${int(r.c)} of ${int(r.n)}`;
const get = (a, k) => a.find((x) => x.key === k);
export const charts = [
  { id: 'chart-platforms', file: `${SLUG}-1-contractor-website-platform-share.png`,
    title: `WordPress runs ${pct(wp.value)}% of contractor websites`,
    alt: `Bar chart: WordPress ${pct(wp.value)}%, Duda ${pct(get(platforms, 'Duda').v)}%, Wix ${pct(get(platforms, 'Wix').v)}% of ${int(wp.n)} contractor sites`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Platform detected in the homepage HTML of each coded US plumbing, HVAC, roofing and electrical website.', body: bars(platforms, { max: platforms[0].v, highlight: (x) => x.key === 'WordPress', value: pv, note }) }); } },
  { id: 'chart-trades', file: `${SLUG}-2-wordpress-share-by-trade.png`,
    title: `HVAC websites use WordPress most (${pct(wpTrades[0].v)}%)`,
    alt: `Bar chart: WordPress share by trade, HVAC ${pct(wpTrades[0].v)}% highest`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded websites in each trade built on WordPress.', body: bars(wpTrades, { max: wpTrades[0].v, highlight: (x) => x.key === wpTrades[0].key, value: pv, note }) }); } },
  { id: 'chart-schema', file: `${SLUG}-3-localbusiness-schema-by-platform.png`,
    title: `Duda sites carry LocalBusiness schema most often (${pct(schemaBy[0].v)}%)`,
    alt: `Bar chart: LocalBusiness schema by platform, Duda ${pct(schemaBy[0].v)}%, WordPress ${pct(get(schemaBy, 'WordPress').v)}%`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded websites on each platform with LocalBusiness-type structured data in the homepage HTML. Platforms with 100+ sites.', body: bars(schemaBy, { max: schemaBy[0].v, highlight: (x) => x.key === 'Duda', value: pv, note }) }); } },
  { id: 'chart-viewport', file: `${SLUG}-4-mobile-viewport-by-platform.png`,
    title: `${pct(100 - get(viewportBy, 'Other/unknown').v)}% of unidentified-platform sites lack a mobile viewport tag`,
    alt: `Bar chart: mobile viewport tag by platform, lowest for unidentified platforms at ${pct(get(viewportBy, 'Other/unknown').v)}%`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded websites on each platform whose homepage declares a mobile viewport. Platforms with 100+ sites.', body: bars(viewportBy, { max: 100, highlight: (x) => x.key === 'Other/unknown', value: pv, note }) }); } },
];
export const art = featureArt({
  kicker: 'Original research · Contractor websites',
  title: 'Contractor Website Builder Statistics',
  sub: `We checked which platform ${int(wp.n)} US contractor websites run on.`,
  big: `${pct(wp.value)}%`, bigLabel: 'of contractor websites run on WordPress',
  compare: [{ label: 'WordPress', v: wp.value, text: `${pct(wp.value)}%`, hl: true }, { label: 'Hosted builders combined', v: builders.v, text: `${pct(builders.v)}%` }],
  source: `Source: ${STUDY_NAME} · onwardcraft.com · ${int(wp.n)} websites, ${data.crawled}`,
});
