//#region node_modules/.nitro/vite/services/ssr/assets/videoUrls-DuDGlYIc.js
var APIFY_MEDIA_HOST = "api.apify.com";
var APIFY_RECORD_PATH = /^\/v2\/key-value-stores\/[^/]+\/records\/[^/]+$/;
var isApifyMediaUrl = (value) => {
	try {
		const url = new URL(value);
		return url.protocol === "https:" && url.hostname === APIFY_MEDIA_HOST && APIFY_RECORD_PATH.test(url.pathname);
	} catch {
		return false;
	}
};
var playableVideoUrl = (value) => {
	if (value.startsWith("/api/public/apify-video?")) return value.replace("/api/public/apify-video?", "/api/public/apify-media?");
	if (!value || !isApifyMediaUrl(value)) return value;
	return `/api/public/apify-media?src=${encodeURIComponent(value)}`;
};
//#endregion
export { playableVideoUrl as n, isApifyMediaUrl as t };
