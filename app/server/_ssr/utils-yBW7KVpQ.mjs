import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/utils-yBW7KVpQ.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function parseInputNumber(value) {
	if (typeof value === "number") return value;
	const lowerVal = value.toLowerCase().trim();
	if (!lowerVal) return 0;
	if (lowerVal.includes(":") || /\d\s*h\b/.test(lowerVal) || /\d\s*s\b/.test(lowerVal)) return parseDuration(value);
	const clean = lowerVal.replace(/[,\s_]/g, "").replace(/[^0-9.kmb]/g, "");
	if (!clean) return 0;
	let multiplier = 1;
	if (clean.endsWith("b")) multiplier = 1e9;
	else if (clean.endsWith("m")) multiplier = 1e6;
	else if (clean.endsWith("k")) multiplier = 1e3;
	const numPart = clean.replace(/[kmb]/g, "");
	const parsed = parseFloat(numPart) * multiplier;
	return isNaN(parsed) ? 0 : parsed;
}
function parseDuration(value) {
	const hMatch = value.match(/(\d+)\s*h/i);
	const mMatch = value.match(/(\d+)\s*m/i);
	const sMatch = value.match(/(\d+)\s*s/i);
	const parts = value.split(":").filter((p) => !isNaN(parseInt(p)));
	let h = 0, m = 0, s = 0;
	if (hMatch) h = parseInt(hMatch[1]);
	if (mMatch) m = parseInt(mMatch[1]);
	if (sMatch) s = parseInt(sMatch[1]);
	if (h === 0 && m === 0 && s === 0 && parts.length > 0) {
		if (parts.length === 3) {
			h = parseInt(parts[0]);
			m = parseInt(parts[1]);
			s = parseInt(parts[2]);
		} else if (parts.length === 2) {
			m = parseInt(parts[0]);
			s = parseInt(parts[1]);
		} else if (parts.length === 1) s = parseInt(parts[0]);
	}
	return h * 3600 + m * 60 + s;
}
function formatDuration(totalSeconds) {
	const h = Math.floor(totalSeconds / 3600);
	const m = Math.floor(totalSeconds % 3600 / 60);
	const s = totalSeconds % 60;
	let res = "";
	if (h > 0) res += `${h}h:`;
	res += `${m.toString().padStart(2, "0")}m:`;
	res += `${s.toString().padStart(2, "0")}s`;
	return res;
}
//#endregion
export { parseInputNumber as i, formatDuration as n, parseDuration as r, cn as t };
