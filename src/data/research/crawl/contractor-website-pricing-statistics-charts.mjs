// Charts for the contractor website pricing study. Every value comes from the study's results.csv
// (via contractor-website-pricing-statistics.json). Shared by the page and the PNG export.
import data from './contractor-website-pricing-statistics.json' with { type: 'json' };
import { chartCss, SITE_URL, int, pct, makeR, bars, table, framer, featureArt, TRADE } from '../oc-study-kit.mjs';
export { chartCss };
export const D = data;
export const SLUG = data.slug;
export const PAGE_URL = `${SITE_URL}/blog/${SLUG}/`;
export const ASSET_DIR = `/research/${SLUG}`;
export const STUDY_NAME = 'Contractor Website Pricing Study';
export const R = makeR(data);
export { int, pct };
const frame = framer(`Source: ${STUDY_NAME} · onwardcraft.com · ${int(R('01-C02').value)} US contractor websites, crawled ${data.crawled}`);
const T = ['plumbing', 'hvac_service', 'roofing', 'electrician'];
const byTrade = (metric) => T.map((t) => Object.values(data.rows).find((r) => r.metric === metric && r.segment === t)).map((r) => ({ label: TRADE[r.segment], v: r.value, c: r.count, n: r.n, key: r.segment }));
const all = (metric) => Object.values(data.rows).find((r) => r.metric === metric && r.segment === 'all');
const sorted = (a) => [...a].sort((x, y) => y.v - x.v);
const pv = (r) => `${pct(r.v)}%`;
const note = (r) => `${int(r.c)} of ${int(r.n)}`;
const coded = R('01-C02');

export const charts = [
  {
    id: 'chart-categories', file: `${SLUG}-1-price-coupon-financing-or-nothing.png`,
    title: `Only ${pct(R('01-C07').value)}% of contractor websites show a dollar price; ${pct(R('01-C22').value)}% show no price, coupon or financing`,
    alt: `Bar chart: ${pct(R('01-C07').value)}% of ${int(coded.value)} contractor sites show a price, ${pct(R('01-C22').value)}% show nothing`,
    html() {
      const rows = [
        { label: 'Dollar price for a service', v: R('01-C07').value, c: R('01-C07').count, n: R('01-C07').n, hl: true },
        { label: 'Financing offer only', v: R('01-C17').value, c: R('01-C17').count, n: R('01-C17').n },
        { label: 'Coupon or discount only', v: R('01-C12').value, c: R('01-C12').count, n: R('01-C12').n },
        { label: 'No price, coupon or financing', v: R('01-C22').value, c: R('01-C22').count, n: R('01-C22').n },
      ];
      return frame({ id: this.id, title: this.title, sub: `What each of ${int(coded.value)} US plumbing, HVAC, roofing and electrical websites shows (homepage plus up to 4 linked pages). Each site counted once, in the first category that applies.`, body: bars(rows, { max: R('01-C22').value, highlight: (r) => r.hl, value: pv, note }) });
    },
  },
  {
    id: 'chart-trades', file: `${SLUG}-2-price-shown-by-trade.png`,
    title: `HVAC websites show a price most often (${pct(R('01-C09').value)}%); electricians least (${pct(R('01-C11').value)}%)`,
    alt: `Bar chart of sites showing a price by trade: HVAC ${pct(R('01-C09').value)}%, electricians ${pct(R('01-C11').value)}%`,
    html() { const r = sorted(byTrade('price_cat_price_shown')); return frame({ id: this.id, title: this.title, sub: 'Share of coded websites in each trade that show a dollar price for a service.', body: bars(r, { max: r[0].v, highlight: (x) => x.key === 'hvac_service', value: pv, note }) }); },
  },
  {
    id: 'chart-financing', file: `${SLUG}-3-financing-mentions-by-trade.png`,
    title: `${pct(R('01-C39').value)}% of HVAC websites mention financing`,
    alt: `Bar chart of sites mentioning financing: HVAC ${pct(R('01-C39').value)}%, roofing ${pct(R('01-C40').value)}%, electricians ${pct(R('01-C41').value)}%`,
    html() { const r = sorted(byTrade('financing_mention_any')); return frame({ id: this.id, title: this.title, sub: `Share of coded websites that mention financing, payment plans or 0% APR (with or without a price). All trades: ${pct(R('01-C37').value)}%.`, body: bars(r, { max: r[0].v, highlight: (x) => x.key === 'hvac_service', value: pv, note }) }); },
  },
  {
    id: 'chart-coupons', file: `${SLUG}-4-coupons-by-trade.png`,
    title: `HVAC and plumbing websites lean on coupons: ${pct(R('01-C44').value)}% and ${pct(R('01-C43').value)}%`,
    alt: `Bar chart of sites with coupons or specials: HVAC ${pct(R('01-C44').value)}%, plumbing ${pct(R('01-C43').value)}%`,
    html() { const r = sorted(byTrade('coupon_mention_any')); return frame({ id: this.id, title: this.title, sub: `Share of coded websites showing a coupon, "$ off", "% off" or specials offer. All trades: ${pct(R('01-C42').value)}%.`, body: bars(r, { max: r[0].v, highlight: (x) => x.key === 'hvac_service' || x.key === 'plumbing', value: pv, note }) }); },
  },
  {
    id: 'chart-estimate', file: `${SLUG}-5-free-estimate-vs-price-by-trade.png`,
    title: `${pct(R('01-C35').value)}% of roofing websites offer a free estimate; ${pct(R('01-C10').value)}% show a price`,
    alt: `Table: roofing ${pct(R('01-C35').value)}% free estimate vs ${pct(R('01-C10').value)}% price shown, by trade`,
    html() {
      const fe = byTrade('free_estimate_offer'), ps = byTrade('price_cat_price_shown');
      const rows = fe.map((f, i) => [f.label, `${pct(f.v)}%`, `${pct(ps[i].v)}%`, int(f.n)]);
      return frame({ id: this.id, title: this.title, sub: 'Share of coded websites in each trade that offer a free estimate, quote or inspection, next to the share that show a dollar price.', body: table(['Trade', 'Free estimate', 'Price shown', 'Sites'], rows, (r) => r[0] === 'Roofing') });
    },
  },
  {
    id: 'chart-upfront', file: `${SLUG}-6-upfront-pricing-claims-without-a-price.png`,
    title: `${pct(R('01-C27').value)}% of contractor websites promise upfront or honest pricing but show no price`,
    alt: `Bar chart: ${pct(R('01-C27').value)}% claim upfront pricing with no price shown; plumbing highest at ${pct(R('01-C28').value)}%`,
    html() { const r = sorted(byTrade('upfront_claim_no_price')); return frame({ id: this.id, title: this.title, sub: 'Share of coded websites that use "upfront", "flat-rate", "transparent" or "honest" pricing, or "no hidden fees", without showing any dollar price.', body: bars(r, { max: r[0].v, highlight: (x) => x.key === 'plumbing', value: pv, note }) }); },
  },
  {
    id: 'chart-flow', file: `${SLUG}-7-how-the-sample-was-built.png`,
    title: `${int(R('01-C02').value)} of ${int(R('01-C01').value)} sampled contractor websites could be read and coded`,
    alt: `Table of the sample: ${int(R('01-C01').value)} sampled, ${int(R('01-C02').value)} coded, ${int(R('01-C03').value)} unreachable`,
    html() {
      const rows = [['Sampled websites', int(R('01-C01').value)], ['Read and coded', int(R('01-C02').value)], ['Unreachable or blocked visitors', int(R('01-C03').value)], ['Parked, empty or under construction', int(R('01-C05').value)], ['Not a contractor site', int(R('01-C06').value)], ['robots.txt asked us not to crawl', int(R('01-C04').value)]];
      return frame({ id: this.id, title: this.title, sub: `Random sample of single-location websites from Overture Maps Places ${data.release}, 1,500 per trade.`, body: table(['Step', 'Websites'], rows, (r, i) => i === 1) });
    },
  },
];

export const art = featureArt({
  kicker: 'Original research · Contractor websites',
  title: 'Contractor Website Pricing Statistics',
  sub: `We read ${int(coded.value)} US plumbing, HVAC, roofing and electrical websites to see who shows a price.`,
  big: `${pct(R('01-C07').value)}%`,
  bigLabel: 'of contractor websites show a dollar price for a service',
  compare: [
    { label: 'Show a dollar price', v: R('01-C07').value, text: `${pct(R('01-C07').value)}%`, hl: true },
    { label: 'Financing or coupon only', v: R('01-C17').value + R('01-C12').value, text: `${pct(R('01-C17').value + R('01-C12').value)}%` },
    { label: 'No price, coupon or financing', v: R('01-C22').value, text: `${pct(R('01-C22').value)}%` },
  ],
  source: `Source: ${STUDY_NAME} · onwardcraft.com · ${int(coded.value)} websites, ${data.crawled}`,
});
