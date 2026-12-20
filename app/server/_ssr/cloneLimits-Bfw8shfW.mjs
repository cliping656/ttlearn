import { a as numberType, o as objectType, s as stringType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cloneLimits-Bfw8shfW.js
/** Input shape accepted by the TikTok scraper server function. */
var scrapeInputSchema = objectType({
	username: stringType().min(1).max(60),
	count: numberType().int().min(1).max(60).default(60)
});
//#endregion
export { scrapeInputSchema as t };
