import { r as parseDuration } from "./utils-yBW7KVpQ.mjs";
import { c as refreshLegacyAgeGroups, i as organicTotalPlayTime, l as refreshLegacyViewsByDay, n as organicAudienceRegions, o as organicWatchedFull, r as organicAvgWatchTime } from "./organicInsights-CrY7-aq4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bulkInsights-7_3Eh8-u.js
var formatCountryPercentage = (percentage) => percentage.toFixed(1);
var defaultAudienceRegions = [
	{
		name: "United States",
		percentage: 48
	},
	{
		name: "United Kingdom",
		percentage: 19
	},
	{
		name: "Singapore",
		percentage: 12
	},
	{
		name: "Saudi Arabia",
		percentage: 9
	},
	{
		name: "Canada",
		percentage: 6
	},
	{
		name: "Australia",
		percentage: 4
	},
	{
		name: "France",
		percentage: 2
	}
];
function seedFor(text) {
	let seed = 2166136261;
	for (let i = 0; i < text.length; i++) seed = Math.imul(seed ^ text.charCodeAt(i), 16777619);
	seed = Math.imul(seed ^ seed >>> 16, 2246822507);
	seed = Math.imul(seed ^ seed >>> 13, 3266489909);
	return (seed ^ seed >>> 16) >>> 0;
}
function estimateAudienceRegions(id, views, base = defaultAudienceRegions, variation = 4) {
	const regions = base.map((region) => ({
		name: region.name.trim(),
		percentage: region.percentage
	}));
	if (variation === 0 || regions.length < 2) return regions;
	const units = 1e6;
	const original = regions.map((region) => Math.round(region.percentage * units));
	const values = [...original];
	const range = Math.round(variation * units);
	const order = regions.map((region, index) => ({
		index,
		seed: seedFor(`${id}:${views}:country-order:${region.name}`)
	})).sort((a, b) => a.seed - b.seed).map((item) => item.index);
	for (let step = 0; step < order.length; step++) {
		const i = order[step], j = order[(step + 1) % order.length];
		if (i === void 0 || j === void 0 || i === j) continue;
		const first = values[i] ?? 0, second = values[j] ?? 0;
		const firstBase = original[i] ?? 0, secondBase = original[j] ?? 0;
		const low = Math.ceil(Math.max(0 - first, firstBase - range - first, second - 100 * units, second - secondBase - range) / (units / 10));
		const high = Math.floor(Math.min(100 * units - first, firstBase + range - first, second, second - secondBase + range) / (units / 10));
		if (low > high) continue;
		const delta = (low + seedFor(`${id}:${views}:country-transfer:${regions[i]?.name}:${regions[j]?.name}`) % (high - low + 1)) * (units / 10);
		values[i] = first + delta;
		values[j] = second - delta;
	}
	return regions.map((region, index) => ({
		...region,
		percentage: (values[index] ?? 0) / units
	}));
}
var legacyNames = [
	"United States",
	"Nigeria",
	"Indonesia",
	"France",
	"South Africa",
	"Brazil",
	"Ghana",
	"Egypt",
	"Côte d'Ivoire",
	"Colombia",
	"India"
];
var legacyPercentages = [
	9.1,
	8.2,
	4.4,
	3.5,
	3.2,
	3.1,
	3,
	2.9,
	1.9,
	1.9,
	1.8
];
function refreshLegacyAudienceRegions(id, views, regions) {
	const legacy = (regions.length === 11 || regions.length === 12) && legacyNames.every((name, index) => regions[index]?.name === name && regions[index]?.percentage === legacyPercentages[index]) && (regions.length === 11 || regions[11]?.name === "Other" && regions[11]?.percentage === 57);
	return !regions.length || legacy ? estimateAudienceRegions(id, views) : regions;
}
var BULK_SETTINGS_KEY = "bulk_insight_settings";
var defaultBulkSettings = {
	enabled: false,
	countryVariation: 4,
	secondsPer1000Views: 3600,
	averageWatchPercent: 90,
	watchedFullPercent: 10,
	trafficSources: {
		forYouPage: 70,
		following: 15,
		profile: 7,
		search: 4,
		sounds: 2,
		hashtags: 2
	},
	audienceRegions: defaultAudienceRegions.map((region) => ({ ...region }))
};
var validPercent = (value) => Number.isFinite(value) && value >= 0 && value <= 100;
function validateBulkSettings(input) {
	if (!input || typeof input !== "object") return "Invalid video settings.";
	const settings = input;
	if (typeof settings.enabled !== "boolean") return "Invalid auto-apply setting.";
	if (!Number.isSafeInteger(settings.secondsPer1000Views) || settings.secondsPer1000Views < 0) return "Enter a valid total play time.";
	if (settings.averageWatchSeconds !== void 0 && (!Number.isFinite(settings.averageWatchSeconds) || settings.averageWatchSeconds < 0)) return "Enter a valid average watch time in seconds.";
	if (settings.watchedFullOverridePercent !== void 0 && !validPercent(settings.watchedFullOverridePercent)) return "Watched full video must be between 0 and 100%.";
	if (settings.averageWatchPercent !== void 0 && !validPercent(settings.averageWatchPercent) || settings.watchedFullPercent !== void 0 && !validPercent(settings.watchedFullPercent)) return "Watch percentages must be between 0 and 100.";
	if (settings.topCountryMinPercent !== void 0 && (!Number.isFinite(settings.topCountryMinPercent) || settings.topCountryMinPercent < 30 || settings.topCountryMinPercent > 90)) return "Top country must be between 30 and 90%.";
	if (settings.countryVariation !== void 0 && (!Number.isFinite(settings.countryVariation) || settings.countryVariation < 0 || settings.countryVariation > 4)) return "Country variation must be between 0 and 4 percentage points.";
	if (!settings.trafficSources || typeof settings.trafficSources !== "object") return "Invalid traffic sources.";
	const traffic = Object.values(settings.trafficSources);
	if (traffic.length !== 6 || [
		"forYouPage",
		"following",
		"profile",
		"search",
		"sounds",
		"hashtags"
	].some((key) => !Object.hasOwn(settings.trafficSources, key)) || traffic.some((value) => !validPercent(value)) || Math.abs(traffic.reduce((a, b) => a + b, 0) - 100) > 1e-6) return "Traffic sources must total 100%.";
	const regions = settings.audienceRegions;
	if (!Array.isArray(regions) || !regions.length || regions.some((region) => !region || typeof region.name !== "string" || !region.name.trim() || !validPercent(region.percentage))) return "Enter a country name and percentage for every location.";
	if (new Set(regions.map((region) => region.name.trim().toLowerCase())).size !== regions.length) return "Audience locations must have unique names.";
	if (Math.abs(regions.reduce((sum, region) => sum + region.percentage, 0) - 100) > 1e-6) return "Audience locations must total 100%.";
	return null;
}
function hashSeed(text) {
	let value = 2166136261;
	for (let i = 0; i < text.length; i++) value = Math.imul(value ^ text.charCodeAt(i), 16777619);
	return value >>> 0;
}
function orderedAudienceRegions(regions, _reelId) {
	return regions.map((region, i) => ({
		region,
		i
	})).sort((a, b) => b.region.percentage - a.region.percentage || a.region.name.localeCompare(b.region.name));
}
function countryEstimates(reel, settings) {
	if (!settings.customCountries) return organicAudienceRegions(reel.id, settings.topCountryMinPercent ?? 30);
	return orderedAudienceRegions(estimateAudienceRegions(reel.id, reel.insights.views, settings.audienceRegions, settings.countryVariation ?? 4), reel.id).map(({ region }) => region);
}
function seededFraction(reel, key) {
	return hashSeed(`${reel.id}:${reel.insights.views}:${key}`) / 4294967295;
}
function customWatchedFullPercent(reel, base) {
	if (base === 0) return 0;
	const low = Math.max(0, base - 3);
	const high = Math.min(100, base + 4);
	const value = low + seededFraction(reel, "custom-full") * (high - low);
	return Math.min(high, Math.max(low, Number(value.toFixed(1))));
}
function customAvgWatchSeconds(reel, duration, base) {
	if (base === 0 || duration <= 0) return 0;
	const low = Math.max(0, base - 3);
	const high = Math.min(duration, base + 3);
	if (low >= high) return Math.min(duration, base);
	const value = low + seededFraction(reel, "custom-avg") * (high - low);
	return Math.min(high, Math.max(low, Math.round(value * 10) / 10));
}
function applyToReel(reel, settings) {
	const views = reel.insights.views;
	const duration = parseDuration(reel.duration);
	const totalPlayTime = settings.customTotalPlayTime ? Math.round(views / 1e3 * settings.secondsPer1000Views) : organicTotalPlayTime(reel.id);
	if (!Number.isSafeInteger(views) || views < 0 || !Number.isFinite(duration) || duration < 0 || !Number.isSafeInteger(totalPlayTime)) throw new Error("A video has invalid views or duration. Fetch it again before applying settings.");
	return {
		...reel,
		insights: {
			...reel.insights,
			totalPlayTime,
			avgWatchTime: settings.averageWatchSeconds === void 0 ? organicAvgWatchTime(reel.id) : customAvgWatchSeconds(reel, duration, settings.averageWatchSeconds),
			watchedFull: settings.watchedFullOverridePercent === void 0 ? organicWatchedFull(reel.id) : customWatchedFullPercent(reel, settings.watchedFullOverridePercent),
			viewsByDay: refreshLegacyViewsByDay(reel.id, views, reel.insights.viewsByDay),
			ageGroups: refreshLegacyAgeGroups(reel.id, reel.insights.ageGroups),
			trafficSources: { ...settings.trafficSources },
			audienceRegions: countryEstimates(reel, settings)
		}
	};
}
function applyBulkInsights(reels, settings) {
	const error = validateBulkSettings(settings);
	if (error) throw new Error(error);
	if (!settings.enabled) return reels;
	return reels.map((reel) => applyToReel(reel, settings));
}
async function applyBulkInsightsBatched(reels, settings) {
	const error = validateBulkSettings(settings);
	if (error) throw new Error(error);
	if (!settings.enabled) return reels;
	const output = [];
	for (let offset = 0; offset < reels.length; offset += 25) {
		for (const reel of reels.slice(offset, offset + 25)) output.push(applyToReel(reel, settings));
		if (offset + 25 < reels.length) await new Promise((resolve) => setTimeout(resolve, 0));
	}
	return output;
}
function persistBulkResult(storage, reels, settings) {
	const previousSettings = storage.getItem(BULK_SETTINGS_KEY);
	const previousReels = storage.getItem("user_reels");
	const nextSettings = JSON.stringify(settings), nextReels = JSON.stringify(reels);
	try {
		storage.setItem("user_reels", nextReels);
		storage.setItem(BULK_SETTINGS_KEY, nextSettings);
	} catch (error) {
		try {
			if (previousReels === null) storage.removeItem("user_reels");
			else storage.setItem("user_reels", previousReels);
			if (previousSettings === null) storage.removeItem(BULK_SETTINGS_KEY);
			else storage.setItem(BULK_SETTINGS_KEY, previousSettings);
		} catch {}
		throw error;
	}
}
var sameRegions = (a, b) => a.length === b.length && a.every((region, i) => region.name === b[i]?.name && region.percentage === b[i]?.percentage);
function migrateBulkSettings(settings) {
	const next = { ...settings };
	if (next.customTotalPlayTime === void 0 && next.secondsPer1000Views !== defaultBulkSettings.secondsPer1000Views) next.customTotalPlayTime = true;
	if (next.customCountries === void 0 && (!sameRegions(next.audienceRegions, defaultAudienceRegions) || (next.countryVariation ?? 4) !== 4)) next.customCountries = true;
	return next;
}
function loadBulkSettings() {
	try {
		const saved = localStorage.getItem(BULK_SETTINGS_KEY);
		if (!saved) return structuredClone(defaultBulkSettings);
		const parsed = JSON.parse(saved);
		if (typeof parsed.enabled !== "boolean" || validateBulkSettings(parsed)) return structuredClone(defaultBulkSettings);
		return migrateBulkSettings(parsed);
	} catch {
		return structuredClone(defaultBulkSettings);
	}
}
//#endregion
export { orderedAudienceRegions as a, validateBulkSettings as c, loadBulkSettings as i, applyBulkInsightsBatched as n, persistBulkResult as o, formatCountryPercentage as r, refreshLegacyAudienceRegions as s, applyBulkInsights as t };
