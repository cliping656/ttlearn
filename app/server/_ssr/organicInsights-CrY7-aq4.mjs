//#region node_modules/.nitro/vite/services/ssr/assets/organicInsights-CrY7-aq4.js
var TOTAL_PLAY_MIN = 3010;
var AVG_WATCH_MIN = 5.1;
var FULL_WATCH_MIN = 5.1;
var organicCountryPool = [
	"Singapore",
	"Australia",
	"France",
	"Canada",
	"Sweden",
	"India",
	"Pakistan",
	"Sri Lanka",
	"Bangladesh",
	"Germany",
	"Spain",
	"Saudi Arabia",
	"Netherlands",
	"Philippines",
	"United Arab Emirates",
	"Ireland"
];
function hash(text) {
	let seed = 2166136261;
	for (let i = 0; i < text.length; i++) seed = Math.imul(seed ^ text.charCodeAt(i), 16777619);
	seed = Math.imul(seed ^ seed >>> 16, 2246822507);
	seed = Math.imul(seed ^ seed >>> 13, 3266489909);
	return (seed ^ seed >>> 16) >>> 0;
}
/** Deterministic fraction in [0, 1] for a video and purpose. */
var organicFraction = (id, key) => hash(`${id}:organic:${key}`) / 4294967295;
/** Independently seeded viewer splits, stored on the reel like other insights. */
function reelViewerTypes(id, saved = {}) {
	const edited = saved.viewerTypesEdited === true;
	const inRange = (value, min, max) => typeof value === "number" && Number.isFinite(value) && (edited ? value >= 0 && value <= 100 : value >= min && value <= max);
	return {
		newViewerPct: inRange(saved.newViewerPct, 10, 30) ? saved.newViewerPct : Number((10 + organicFraction(id, "new-viewers") * 20).toFixed(1)),
		nonFollowersPct: inRange(saved.nonFollowersPct, 75, 99) ? saved.nonFollowersPct : Number((75 + organicFraction(id, "non-followers") * 24).toFixed(1))
	};
}
var organicTotalPlayTime = (id) => Math.round(TOTAL_PLAY_MIN + organicFraction(id, "total-play") * 3620);
var organicAvgWatchTime = (id) => Number((AVG_WATCH_MIN + organicFraction(id, "avg-watch") * 10).toFixed(1));
var organicWatchedFull = (id) => Number((FULL_WATCH_MIN + organicFraction(id, "watched-full") * 10).toFixed(2));
/** Split `total` integer units across weights so the parts sum exactly to `total`. */
function splitUnits(weights, total) {
	const sum = weights.reduce((a, b) => a + b, 0) || 1;
	const raw = weights.map((w) => w / sum * total);
	const parts = raw.map(Math.floor);
	let rest = total - parts.reduce((a, b) => a + b, 0);
	const order = raw.map((v, i) => ({
		i,
		r: v - Math.floor(v)
	})).sort((a, b) => b.r - a.r || a.i - b.i);
	for (let k = 0; rest > 0 && order.length; k = (k + 1) % order.length, rest--) {
		const index = order[k]?.i ?? 0;
		parts[index] = (parts[index] ?? 0) + 1;
	}
	return parts;
}
var DAYS = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
];
/** Seven points with an early peak, natural ups and downs, and a slow tail. */
function organicViewsByDay(id, views) {
	const peak = Math.floor(organicFraction(id, "graph-peak") * 3);
	const spread = 1.1 + organicFraction(id, "graph-spread") * 1.8;
	const floor = .08 + organicFraction(id, "graph-floor") * .22;
	const parts = splitUnits(DAYS.map((_, i) => {
		const distance = i < peak ? (peak - i) * 1.6 : i - peak;
		const curve = Math.exp(-((distance / spread) ** 2));
		const noise = .4 + organicFraction(id, `graph-noise-${i}`) * 1.1;
		const roll = organicFraction(id, `graph-bump-${i}`);
		const bump = i === peak ? 1 : roll > .8 ? 1.6 + roll : roll < .22 ? .05 : 1;
		return (floor + curve) * noise * bump;
	}), Math.max(0, Math.floor(views)));
	return DAYS.map((day, i) => ({
		day,
		views: parts[i] ?? 0
	}));
}
var AGE_RANGES = [
	"13-17",
	"18-24",
	"25-34",
	"35-44",
	"45+"
];
var AGE_BASE = [
	15,
	42,
	26,
	11,
	6
];
/** Age groups vary per video; one decimal each and an exact 100% total. */
function organicAgeGroups(id) {
	const tenths = splitUnits(AGE_BASE.map((base, i) => base * (.6 + organicFraction(id, `age-${i}`) * .8)), 1e3);
	return AGE_RANGES.map((range, i) => ({
		range,
		percentage: (tenths[i] ?? 0) / 10
	}));
}
/**
* US or UK leads (US most of the time) above the minimum, the other one is second,
* then a random set of countries from the pool. One decimal, descending, total 100.
*/
function organicAudienceRegions(id, topMinPercent = 30) {
	const topMin = Math.min(90, Math.max(30, topMinPercent));
	const leaders = organicFraction(id, "top-country") < .8 ? ["United States", "United Kingdom"] : ["United Kingdom", "United States"];
	const others = organicCountryPool.map((name) => ({
		name,
		seed: organicFraction(id, `country-pick:${name}`)
	})).sort((a, b) => a.seed - b.seed).slice(0, 4 + Math.floor(organicFraction(id, "country-count") * 3)).map((item) => item.name);
	const names = [...leaders, ...others];
	const tail = [1];
	for (let i = 1; i < names.length - 1; i++) tail.push((tail[i - 1] ?? 1) * (.5 + organicFraction(id, `country-decay-${i}`) * .35));
	const secondShare = 1 / tail.reduce((a, b) => a + b, 0);
	const minTop = 100 * secondShare / (1 + secondShare) + 1.5;
	const top = Math.max(minTop, topMin + .1 + organicFraction(id, "top-share") * Math.min(20, 95 - topMin));
	const topTenths = Math.round(top * 10);
	const tailTenths = splitUnits(tail, 1e3 - topTenths);
	return names.map((name, i) => ({
		name,
		percentage: (i === 0 ? topTenths : tailTenths[i - 1] ?? 0) / 10
	})).sort((a, b) => b.percentage - a.percentage || a.name.localeCompare(b.name));
}
var LEGACY_VIEW_SHARES = [
	.15,
	.2,
	.18,
	.15,
	.12,
	.1,
	.1
];
var LEGACY_AGES = [
	15,
	45,
	25,
	10,
	5
];
/** Replace only the old identical generated graph; never touch edited graphs. */
function refreshLegacyViewsByDay(id, views, days) {
	const legacy = days.length === 7 && days.every((d, i) => !d.manual && d.xPct === void 0 && d.day === DAYS[i] && d.views === Math.floor(views * (LEGACY_VIEW_SHARES[i] ?? 0)));
	return !days.length || legacy ? organicViewsByDay(id, views) : days;
}
/** Replace only the old identical generated age split; never touch edited ages. */
function refreshLegacyAgeGroups(id, groups) {
	const legacy = groups.length === 5 && groups.every((g, i) => g.range === AGE_RANGES[i] && g.percentage === LEGACY_AGES[i]);
	return !groups.length || legacy ? organicAgeGroups(id) : groups;
}
//#endregion
export { organicViewsByDay as a, refreshLegacyAgeGroups as c, organicTotalPlayTime as i, refreshLegacyViewsByDay as l, organicAudienceRegions as n, organicWatchedFull as o, organicAvgWatchTime as r, reelViewerTypes as s, organicAgeGroups as t };
