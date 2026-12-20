globalThis.__nitro_main__ = import.meta.url;
import { a as serve, i as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { i as toEventHandler, n as defineHandler, o as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"2df-7qavf8rwWe9N1tM0mEYW9cdDr14\"",
		"mtime": "2026-12-07T12:01:03.836Z",
		"size": 735,
		"path": "../public/manifest.webmanifest"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-07T12:01:03.836Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/.well-known/assetlinks.json": {
		"type": "application/json",
		"etag": "\"156-4F1+8lmgTjrhGiXAuQ7Ltegd4mI\"",
		"mtime": "2026-12-07T12:01:03.828Z",
		"size": 342,
		"path": "../public/.well-known/assetlinks.json"
	},
	"/tiktok-logo.png": {
		"type": "image/png",
		"etag": "\"7e5b-qe7gdCLH/oUBT6QHJrOmntFlmqI\"",
		"mtime": "2026-12-07T12:01:03.837Z",
		"size": 32347,
		"path": "../public/tiktok-logo.png"
	},
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"a7a-ggJ+4K/bzITbui1mDnp8gPJFZZQ\"",
		"mtime": "2026-12-07T12:01:03.837Z",
		"size": 2682,
		"path": "../public/favicon.png"
	},
	"/icons/apple-touch-icon.png": {
		"type": "image/png",
		"etag": "\"25df-MlYoGShwp4OKhNdQmQbTKh5Q+g4\"",
		"mtime": "2026-12-07T12:01:03.830Z",
		"size": 9695,
		"path": "../public/icons/apple-touch-icon.png"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"2886-//xDIDy6S43vjQDG9aFTbQoeOqA\"",
		"mtime": "2026-12-07T12:01:03.828Z",
		"size": 10374,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"7f6f-pVPF9HZRavEMkSAuiG6IRm+AhBE\"",
		"mtime": "2026-12-07T12:01:03.834Z",
		"size": 32623,
		"path": "../public/icons/icon-512.png"
	},
	"/splash/splash-1125x2436.png": {
		"type": "image/png",
		"etag": "\"5cec-eMTcUmmk90USRIxcoQPOq71h+EM\"",
		"mtime": "2026-12-07T12:01:03.829Z",
		"size": 23788,
		"path": "../public/splash/splash-1125x2436.png"
	},
	"/icons/icon-maskable-512.png": {
		"type": "image/png",
		"etag": "\"4b22-XWV0AwVIyAu/wcizn2CtXwL1iOY\"",
		"mtime": "2026-12-07T12:01:03.828Z",
		"size": 19234,
		"path": "../public/icons/icon-maskable-512.png"
	},
	"/splash/splash-1136x640.png": {
		"type": "image/png",
		"etag": "\"250d-+hQWkCIItd3qg9eu/R+xjpxTIN0\"",
		"mtime": "2026-12-07T12:01:03.829Z",
		"size": 9485,
		"path": "../public/splash/splash-1136x640.png"
	},
	"/splash/splash-1170x2532.png": {
		"type": "image/png",
		"etag": "\"62d9-+99tKoOFmIXaNh/Z+JbperiiNL8\"",
		"mtime": "2026-12-07T12:01:03.829Z",
		"size": 25305,
		"path": "../public/splash/splash-1170x2532.png"
	},
	"/splash/splash-1179x2556.png": {
		"type": "image/png",
		"etag": "\"6450-fU3W8LEQ8pgfpawIVWP7DOC7tVY\"",
		"mtime": "2026-12-07T12:01:03.829Z",
		"size": 25680,
		"path": "../public/splash/splash-1179x2556.png"
	},
	"/splash/splash-1242x2208.png": {
		"type": "image/png",
		"etag": "\"6728-hRC+ER750uIw11RmTYPmWeEXh/I\"",
		"mtime": "2026-12-07T12:01:03.829Z",
		"size": 26408,
		"path": "../public/splash/splash-1242x2208.png"
	},
	"/splash/splash-1242x2688.png": {
		"type": "image/png",
		"etag": "\"6e11-b9BhFQ+XKSgHXRwyl7AIOfGus9E\"",
		"mtime": "2026-12-07T12:01:03.829Z",
		"size": 28177,
		"path": "../public/splash/splash-1242x2688.png"
	},
	"/splash/splash-1792x828.png": {
		"type": "image/png",
		"etag": "\"3b4a-NgWmJ3MMLm7KDhMejZUGUYBuMuw\"",
		"mtime": "2026-12-07T12:01:03.830Z",
		"size": 15178,
		"path": "../public/splash/splash-1792x828.png"
	},
	"/splash/splash-1334x750.png": {
		"type": "image/png",
		"etag": "\"2f3c-fszNjhuQjUd/Umbpm7gXXb2SBkg\"",
		"mtime": "2026-12-07T12:01:03.830Z",
		"size": 12092,
		"path": "../public/splash/splash-1334x750.png"
	},
	"/splash/splash-1290x2796.png": {
		"type": "image/png",
		"etag": "\"753d-u7zHLjxND9VcQZKQEHsN7vzcRwY\"",
		"mtime": "2026-12-07T12:01:03.829Z",
		"size": 30013,
		"path": "../public/splash/splash-1290x2796.png"
	},
	"/splash/splash-2340x1080.png": {
		"type": "image/png",
		"etag": "\"59a9-PNfYgOuol0acsZnnqfjbWKvpzGY\"",
		"mtime": "2026-12-07T12:01:03.830Z",
		"size": 22953,
		"path": "../public/splash/splash-2340x1080.png"
	},
	"/splash/splash-2436x1125.png": {
		"type": "image/png",
		"etag": "\"5f69-as+UueVoCPrU9xv4jWLuMOJNggQ\"",
		"mtime": "2026-12-07T12:01:03.831Z",
		"size": 24425,
		"path": "../public/splash/splash-2436x1125.png"
	},
	"/splash/splash-2208x1242.png": {
		"type": "image/png",
		"etag": "\"6a04-5UiY6vzD3m5JsiPBpONHlrycoVU\"",
		"mtime": "2026-12-07T12:01:03.830Z",
		"size": 27140,
		"path": "../public/splash/splash-2208x1242.png"
	},
	"/splash/splash-2532x1170.png": {
		"type": "image/png",
		"etag": "\"6558-sKIOM+NuIQMwRWfqYlWomcUQb1s\"",
		"mtime": "2026-12-07T12:01:03.833Z",
		"size": 25944,
		"path": "../public/splash/splash-2532x1170.png"
	},
	"/splash/splash-2556x1179.png": {
		"type": "image/png",
		"etag": "\"66fe-tRnEFsYCK2D7vBNBVuy6+jvR//c\"",
		"mtime": "2026-12-07T12:01:03.835Z",
		"size": 26366,
		"path": "../public/splash/splash-2556x1179.png"
	},
	"/splash/splash-1284x2778.png": {
		"type": "image/png",
		"etag": "\"7428-5sgKVZVZXdpfHxbu+Fc5n2LWKwU\"",
		"mtime": "2026-12-07T12:01:03.830Z",
		"size": 29736,
		"path": "../public/splash/splash-1284x2778.png"
	},
	"/splash/splash-1080x2340.png": {
		"type": "image/png",
		"etag": "\"57be-216w5P3/0XVLGAQ90ScyOnzo5iY\"",
		"mtime": "2026-12-07T12:01:03.828Z",
		"size": 22462,
		"path": "../public/splash/splash-1080x2340.png"
	},
	"/splash/splash-2778x1284.png": {
		"type": "image/png",
		"etag": "\"77a2-6TglgGtAElIXBBJ2jFYp2DcE5Dg\"",
		"mtime": "2026-12-07T12:01:03.834Z",
		"size": 30626,
		"path": "../public/splash/splash-2778x1284.png"
	},
	"/splash/splash-2796x1290.png": {
		"type": "image/png",
		"etag": "\"7924-73maMEaDBoEGEyhzJNHYG339eKc\"",
		"mtime": "2026-12-07T12:01:03.834Z",
		"size": 31012,
		"path": "../public/splash/splash-2796x1290.png"
	},
	"/splash/splash-2688x1242.png": {
		"type": "image/png",
		"etag": "\"70fe-wWmblb1gh26dH+bESHOwi8zK+fE\"",
		"mtime": "2026-12-07T12:01:03.835Z",
		"size": 28926,
		"path": "../public/splash/splash-2688x1242.png"
	},
	"/assets/AdminGuard-_hsKn7_B.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ef-AwtgEyqqOQ5+oltxVQZgVayGIzQ\"",
		"mtime": "2026-12-07T12:01:02.694Z",
		"size": 1519,
		"path": "../public/assets/AdminGuard-_hsKn7_B.js"
	},
	"/assets/BulkInsightsPanel-CCL0HCKz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d1d2-NaDTGJ9LI5vERgVGBCveZ+ECRtw\"",
		"mtime": "2026-12-07T12:01:02.694Z",
		"size": 53714,
		"path": "../public/assets/BulkInsightsPanel-CCL0HCKz.js"
	},
	"/assets/EditModal-Q2sshYFw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21ec-/TIqVIKNfub/dAYUlhgmJcvxYlw\"",
		"mtime": "2026-12-07T12:01:02.695Z",
		"size": 8684,
		"path": "../public/assets/EditModal-Q2sshYFw.js"
	},
	"/assets/ExpandableCaption-DKShA1nW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"784-HHoKGS2QEvCdMTgXDkgQxRxnHz0\"",
		"mtime": "2026-12-07T12:01:02.695Z",
		"size": 1924,
		"path": "../public/assets/ExpandableCaption-DKShA1nW.js"
	},
	"/assets/HomeFeed-BRv3c5Dj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c5e-hU65kJ9SUHQdGa/uOizf7xrEg3s\"",
		"mtime": "2026-12-07T12:01:02.695Z",
		"size": 15454,
		"path": "../public/assets/HomeFeed-BRv3c5Dj.js"
	},
	"/assets/InboxPage-B9WBigcx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cda-k++yWSG4soVdaBrA95RNogHVc6Y\"",
		"mtime": "2026-12-07T12:01:02.695Z",
		"size": 7386,
		"path": "../public/assets/InboxPage-B9WBigcx.js"
	},
	"/assets/InsightsPanel-DOL9F3-n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cdf1-hJmMKbgE75riko9rMWXaf06653E\"",
		"mtime": "2026-12-07T12:01:02.695Z",
		"size": 52721,
		"path": "../public/assets/InsightsPanel-DOL9F3-n.js"
	},
	"/assets/ShareIcon-8e1D3zrK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a4-euCd2qTLr8GuHfApPiNedkMfw5k\"",
		"mtime": "2026-12-07T12:01:02.695Z",
		"size": 1700,
		"path": "../public/assets/ShareIcon-8e1D3zrK.js"
	},
	"/assets/VideoDetail-Cd5wfR_Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"44ce-yhszs5NNUpO5CE/6OI+0PIQ5n00\"",
		"mtime": "2026-12-07T12:01:02.695Z",
		"size": 17614,
		"path": "../public/assets/VideoDetail-Cd5wfR_Z.js"
	},
	"/assets/accessKeys.functions-COF4Bh49.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-GBZz8ehGHcI+zQ7gFLXRKCOAtRQ\"",
		"mtime": "2026-12-07T12:01:02.695Z",
		"size": 208,
		"path": "../public/assets/accessKeys.functions-COF4Bh49.js"
	},
	"/assets/avatar-BSerBQ8u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"33-DKYJLoFWAduyGKIyQ/CBXOuJIqk\"",
		"mtime": "2026-12-07T12:01:02.696Z",
		"size": 51,
		"path": "../public/assets/avatar-BSerBQ8u.js"
	},
	"/assets/avatar-eyXByq_0.jpg": {
		"type": "image/jpeg",
		"etag": "\"6721-jSsyb/4gQUNvGO0a8Jizxe+Ko7k\"",
		"mtime": "2026-12-07T12:01:02.705Z",
		"size": 26401,
		"path": "../public/assets/avatar-eyXByq_0.jpg"
	},
	"/assets/badge-check-DEnHk5yW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13c-VRXLKk+APg0sA0kZmMpdyEvIclU\"",
		"mtime": "2026-12-07T12:01:02.696Z",
		"size": 316,
		"path": "../public/assets/badge-check-DEnHk5yW.js"
	},
	"/assets/bookmark-DIav6Cry.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-qoS0Z/iAI9rSOVZoVouYSlTt5pA\"",
		"mtime": "2026-12-07T12:01:02.696Z",
		"size": 230,
		"path": "../public/assets/bookmark-DIav6Cry.js"
	},
	"/assets/bulkInsights-CbOfdzGB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a00-kO6QYDCIyoO9BnDkGXUusWyLZ/o\"",
		"mtime": "2026-12-07T12:01:02.696Z",
		"size": 6656,
		"path": "../public/assets/bulkInsights-CbOfdzGB.js"
	},
	"/assets/button-Bv0sWd2f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"598-pu8K1nNfUHcNaaLWFwAUx23zLIQ\"",
		"mtime": "2026-12-07T12:01:02.696Z",
		"size": 1432,
		"path": "../public/assets/button-Bv0sWd2f.js"
	},
	"/splash/splash-828x1792.png": {
		"type": "image/png",
		"etag": "\"39df-gORUB6xKfwZ00HEBE17+cmC5/EM\"",
		"mtime": "2026-12-07T12:01:03.835Z",
		"size": 14815,
		"path": "../public/splash/splash-828x1792.png"
	},
	"/assets/cloudinary-VbOFdD68.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1053-gp9XskK5d+Gtr+5M67HuAuLWjpw\"",
		"mtime": "2026-12-07T12:01:02.696Z",
		"size": 4179,
		"path": "../public/assets/cloudinary-VbOFdD68.js"
	},
	"/assets/createLucideIcon-BqTUQiBB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"249f-4oRk8lbAUfbKGrbb9v3tWwpkFMw\"",
		"mtime": "2026-12-07T12:01:02.697Z",
		"size": 9375,
		"path": "../public/assets/createLucideIcon-BqTUQiBB.js"
	},
	"/assets/deviceIdentity-BW9h0e9f.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"11cc-/gg/wGg7PdMPuK7zG4jEFX1jm7o\"",
		"mtime": "2026-12-07T12:01:02.697Z",
		"size": 4556,
		"path": "../public/assets/deviceIdentity-BW9h0e9f.js"
	},
	"/splash/splash-750x1334.png": {
		"type": "image/png",
		"etag": "\"2f11-7G9Ssq5sIR1Y0/D88ZV/FADkqYU\"",
		"mtime": "2026-12-07T12:01:03.835Z",
		"size": 12049,
		"path": "../public/splash/splash-750x1334.png"
	},
	"/splash/splash-640x1136.png": {
		"type": "image/png",
		"etag": "\"242b-Q53jW9KEdzSCcAvE3BPTbs3hUZw\"",
		"mtime": "2026-12-07T12:01:03.834Z",
		"size": 9259,
		"path": "../public/splash/splash-640x1136.png"
	},
	"/assets/heart-PSXARrgT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"102-jya9CdQY+559CAxx4wS3TayLuMI\"",
		"mtime": "2026-12-07T12:01:02.697Z",
		"size": 258,
		"path": "../public/assets/heart-PSXARrgT.js"
	},
	"/assets/info-BO1QCOlG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-zqUA+M/ulV/smwr/dgyCUvdT+6U\"",
		"mtime": "2026-12-07T12:01:02.700Z",
		"size": 204,
		"path": "../public/assets/info-BO1QCOlG.js"
	},
	"/assets/input-alqrvDVa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ca-GM35646xt+1pfn8lzxZ4qYs+LdI\"",
		"mtime": "2026-12-07T12:01:02.701Z",
		"size": 970,
		"path": "../public/assets/input-alqrvDVa.js"
	},
	"/assets/key-login-CyZMqWoM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cad-zAfyqkP61sirjQUMF/VWtu++nxk\"",
		"mtime": "2026-12-07T12:01:02.701Z",
		"size": 7341,
		"path": "../public/assets/key-login-CyZMqWoM.js"
	},
	"/assets/mockData-CR_3Eyl_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3033-NMU0F+ARU1k5ZnPiP0NhpMBTQto\"",
		"mtime": "2026-12-07T12:01:02.701Z",
		"size": 12339,
		"path": "../public/assets/mockData-CR_3Eyl_.js"
	},
	"/assets/music-D1ZLYyq4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"db-riwr1qCqxotvcyC+n5ViSCZHG7g\"",
		"mtime": "2026-12-07T12:01:02.701Z",
		"size": 219,
		"path": "../public/assets/music-D1ZLYyq4.js"
	},
	"/assets/organicInsights-D6v-tOJy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b1e-88UwnLMYbyrPChgnWTx/OKzcb4w\"",
		"mtime": "2026-12-07T12:01:02.701Z",
		"size": 2846,
		"path": "../public/assets/organicInsights-D6v-tOJy.js"
	},
	"/assets/play-DuQclCC_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be-y33hZPn54RE3ue3xPPW+U4c6D74\"",
		"mtime": "2026-12-07T12:01:02.701Z",
		"size": 190,
		"path": "../public/assets/play-DuQclCC_.js"
	},
	"/assets/rolldown-runtime-CbXtAM7H.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24d-+aXgvbJ1Wwcp2A8AXKIBByksYC8\"",
		"mtime": "2026-12-07T12:01:02.703Z",
		"size": 589,
		"path": "../public/assets/rolldown-runtime-CbXtAM7H.js"
	},
	"/assets/routes-DTR4IUil.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24c44-1Oh9sc9SoXltaxEyBEoC15Yp4F0\"",
		"mtime": "2026-12-07T12:01:02.703Z",
		"size": 150596,
		"path": "../public/assets/routes-DTR4IUil.js"
	},
	"/assets/save-D0IpGOk9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"147-BD4bvPbe3abhEfICCkU7qfYQla0\"",
		"mtime": "2026-12-07T12:01:02.704Z",
		"size": 327,
		"path": "../public/assets/save-D0IpGOk9.js"
	},
	"/assets/send-DfaSUlgZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122-3YAOK9EhlO2HCu2JX5dRpy5b2mI\"",
		"mtime": "2026-12-07T12:01:02.704Z",
		"size": 290,
		"path": "../public/assets/send-DfaSUlgZ.js"
	},
	"/assets/settings-D_ix_ZJ_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d84-Em4rvDEWab7+hk6NgMwBBrJIwjQ\"",
		"mtime": "2026-12-07T12:01:02.704Z",
		"size": 7556,
		"path": "../public/assets/settings-D_ix_ZJ_.js"
	},
	"/assets/styles-DXi2KZgm.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1c678-igzpG0cTCOIoI7wNd5eSBzQBUhE\"",
		"mtime": "2026-12-07T12:01:02.705Z",
		"size": 116344,
		"path": "../public/assets/styles-DXi2KZgm.css"
	},
	"/assets/search-CO_x7Bdf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae-5ItgYwpUiecmWfdOc6fkQtRIR9Q\"",
		"mtime": "2026-12-07T12:01:02.704Z",
		"size": 174,
		"path": "../public/assets/search-CO_x7Bdf.js"
	},
	"/assets/plus-DHdy7_cL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-4JYNXApGjqh69BuXlUyuOdF2Z8A\"",
		"mtime": "2026-12-07T12:01:02.703Z",
		"size": 230,
		"path": "../public/assets/plus-DHdy7_cL.js"
	},
	"/assets/index-DlhXpGBY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"73f80-VKtUV7F/3KhFyHCprVt88w+bG8c\"",
		"mtime": "2026-12-07T12:01:02.693Z",
		"size": 475008,
		"path": "../public/assets/index-DlhXpGBY.js"
	},
	"/assets/thumb1-DKrkbRCK.jpg": {
		"type": "image/jpeg",
		"etag": "\"eb11-asAltDRdo8fL8E5P9sdsvtuODLA\"",
		"mtime": "2026-12-07T12:01:02.705Z",
		"size": 60177,
		"path": "../public/assets/thumb1-DKrkbRCK.jpg"
	},
	"/assets/telegram-test-N9-kSxCy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f10-mimnJWxWvso/P8WiNJdvWmNqzBE\"",
		"mtime": "2026-12-07T12:01:02.705Z",
		"size": 3856,
		"path": "../public/assets/telegram-test-N9-kSxCy.js"
	},
	"/assets/thumb3-CKRODvpn.jpg": {
		"type": "image/jpeg",
		"etag": "\"efef-2SW89YwYOiuRVsUt8gWXe511ibE\"",
		"mtime": "2026-12-07T12:01:02.706Z",
		"size": 61423,
		"path": "../public/assets/thumb3-CKRODvpn.jpg"
	},
	"/assets/thumb4-CGqbfVI6.jpg": {
		"type": "image/jpeg",
		"etag": "\"88cc-cSLVSc9i2fwGKLD02Mc/rzowTMs\"",
		"mtime": "2026-12-07T12:01:02.706Z",
		"size": 35020,
		"path": "../public/assets/thumb4-CGqbfVI6.jpg"
	},
	"/assets/thumb5-BsAiO-BZ.jpg": {
		"type": "image/jpeg",
		"etag": "\"ba38-5K7StzhWBp6+YZrvAuGIbw0vFIY\"",
		"mtime": "2026-12-07T12:01:02.706Z",
		"size": 47672,
		"path": "../public/assets/thumb5-BsAiO-BZ.jpg"
	},
	"/assets/thumb2-DFH6RPZa.jpg": {
		"type": "image/jpeg",
		"etag": "\"e505-u8ojlAExeFZ3CQU0FVNcMOzQEZc\"",
		"mtime": "2026-12-07T12:01:02.706Z",
		"size": 58629,
		"path": "../public/assets/thumb2-DFH6RPZa.jpg"
	},
	"/assets/thumb6-B3JEQrgK.jpg": {
		"type": "image/jpeg",
		"etag": "\"fb63-WB3gyyt55+9m3HiFRAr0qMrE/b0\"",
		"mtime": "2026-12-07T12:01:02.706Z",
		"size": 64355,
		"path": "../public/assets/thumb6-B3JEQrgK.jpg"
	},
	"/assets/heic2any-tzGXi4ze.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14a1df-2gyPqRc0HVdYRWVd4wnSUNumIfQ\"",
		"mtime": "2026-12-07T12:01:02.697Z",
		"size": 1352159,
		"path": "../public/assets/heic2any-tzGXi4ze.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_vDD4Vf = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_vDD4Vf
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
