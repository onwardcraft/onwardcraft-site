// Charts for the contractor website tracking and booking study. Values come from results.csv (rows 11-C*).
import data from './contractor-website-tracking-statistics.json' with { type: 'json' };
import { chartCss, SITE_URL, int, pct, makeR, bars, framer, featureArt, TRADE } from '../oc-study-kit.mjs';
export { chartCss, int, pct };
export const D = data;
export const SLUG = data.slug;
export const PAGE_URL = `${SITE_URL}/blog/${SLUG}/`;
export const ASSET_DIR = `/research/${SLUG}`;
export const STUDY_NAME = 'Contractor Website Tracking Study';
export const R = makeR(data);
const rows = (m) => Object.values(data.rows).filter((r) => r.metric === m);
const one = (m) => rows(m).find((r) => r.segment === 'all');
export const none = one('no_analytics_or_pixel_detected'), ga4 = one('ga4'), gtm = one('gtm'), pixel = one('meta_pixel'), calls = one('call_tracking'), chat = one('chat_widget'), booking = one('online_booking'), ua = one('ua_only');
const frame = framer(`Source: ${STUDY_NAME} · onwardcraft.com · ${int(none.n)} US contractor websites, crawled ${data.crawled}`);
export const bookingTrades = rows('online_booking').filter((r) => r.segment !== 'all').map((r) => ({ label: TRADE[r.segment], v: r.value, c: r.count, n: r.n, key: r.segment })).sort((a, b) => b.v - a.v);
const NAMES = { housecallpro: 'Housecall Pro', servicetitan: 'ServiceTitan', getjobber: 'Jobber', 'jobber.com': 'Jobber', calendly: 'Calendly', scheduleengine: 'ScheduleEngine', acuityscheduling: 'Acuity Scheduling', fieldedge: 'FieldEdge', setmore: 'Setmore', 'squareup.com/appointments': 'Square Appointments', servicefusion: 'Service Fusion', workiz: 'Workiz' };
const vrows = rows('booking_vendor_share');
export const vendorN = vrows[0].n;
const agg = {};
for (const r of vrows) { const k = NAMES[r.segment]; agg[k] = agg[k] || { label: k, c: 0, n: r.n, key: k }; agg[k].c += r.count; }
export const vendors = Object.values(agg).map((x) => ({ ...x, v: +(100 * x.c / x.n).toFixed(2) })).sort((a, b) => b.v - a.v);
const pv = (r) => `${pct(r.v)}%`;
const note = (r) => `${int(r.c)} of ${int(r.n)}`;
const mk = (label, r, hl) => ({ label, v: r.value, c: r.count, n: r.n, hl });
export const tools = [mk('Google Analytics 4 tag', ga4), mk('Google Tag Manager', gtm), mk('Online booking link or button', booking), mk('Chat widget', chat), mk('Meta (Facebook) pixel', pixel), mk('Old Universal Analytics tag only', ua), mk('Call tracking script', calls)].sort((a, b) => b.v - a.v);
export const charts = [
  { id: 'chart-none', file: `${SLUG}-1-contractor-websites-without-analytics-tag.png`,
    title: `${pct(none.value)}% of contractor websites show no analytics or ad tag`,
    alt: `Bar chart: ${pct(none.value)}% of ${int(none.n)} contractor homepages show no GA4, Tag Manager, Meta pixel or UA tag`,
    html() { const r = [{ label: 'No analytics or ad tag found', v: none.value, c: none.count, n: none.n, hl: true }, { label: 'At least one tag found', v: +(100 - none.value).toFixed(2), c: none.n - none.count, n: none.n }]; return frame({ id: this.id, title: this.title, sub: 'Homepage HTML checked for a GA4 tag, Google Tag Manager, Meta pixel or Universal Analytics tag.', body: bars(r, { max: 100, highlight: (x) => x.hl, value: pv, note }) }); } },
  { id: 'chart-tools', file: `${SLUG}-2-marketing-tools-on-contractor-websites.png`,
    title: `GA4 is the most common tag (${pct(ga4.value)}%); call tracking the rarest (${pct(calls.value)}%)`,
    alt: `Bar chart: GA4 ${pct(ga4.value)}%, Tag Manager ${pct(gtm.value)}%, booking ${pct(booking.value)}%, call tracking ${pct(calls.value)}%`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded contractor homepages with each tool in the HTML.', body: bars(tools, { max: tools[0].v, highlight: (x) => x.label.startsWith('Google Analytics'), value: pv, note }) }); } },
  { id: 'chart-booking', file: `${SLUG}-3-online-booking-by-trade.png`,
    title: `${pct(booking.value)}% offer online booking; HVAC most (${pct(bookingTrades[0].v)}%)`,
    alt: `Bar chart by trade: online booking, HVAC ${pct(bookingTrades[0].v)}%, roofing ${pct(bookingTrades[bookingTrades.length - 1].v)}%`,
    html() { return frame({ id: this.id, title: this.title, sub: 'Share of coded websites in each trade with a "book online" button, scheduling link or booking-tool embed.', body: bars(bookingTrades, { max: bookingTrades[0].v, highlight: (x) => x.key === bookingTrades[0].key, value: pv, note }) }); } },
  { id: 'chart-vendors', file: `${SLUG}-4-booking-software-on-contractor-websites.png`,
    title: `Housecall Pro is the most common booking tool (${pct(vendors[0].v)}%)`,
    alt: `Bar chart: ${vendors.slice(0, 3).map((x) => `${x.label} ${pct(x.v)}%`).join(', ')} of sites with a named booking tool`,
    html() { const top = vendors.filter((x) => x.c >= 5); return frame({ id: this.id, title: this.title, sub: `Share of the ${int(vendorN)} sites whose booking link names a software vendor. Vendors with 5+ sites.`, body: bars(top, { max: top[0].v, highlight: (x) => x === top[0], value: pv, note }) }); } },
];
export const art = featureArt({
  kicker: 'Original research · Contractor websites',
  title: 'Contractor Website Tracking Statistics',
  sub: `We checked ${int(none.n)} US contractor websites for analytics, ad pixels and booking tools.`,
  big: `${pct(none.value)}%`, bigLabel: 'show no analytics or ad tag',
  compare: [{ label: 'GA4 tag', v: ga4.value, text: `${pct(ga4.value)}%` }, { label: 'No analytics or ad tag', v: none.value, text: `${pct(none.value)}%`, hl: true }],
  source: `Source: ${STUDY_NAME} · onwardcraft.com · ${int(none.n)} websites, ${data.crawled}`,
});
