import { r as __toESM } from "../_runtime.mjs";
import { i as parseInputNumber } from "./utils-yBW7KVpQ.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-C-ShwT2F.mjs";
import { a as organicViewsByDay, c as refreshLegacyAgeGroups, i as organicTotalPlayTime, l as refreshLegacyViewsByDay, n as organicAudienceRegions, o as organicWatchedFull, r as organicAvgWatchTime, s as reelViewerTypes, t as organicAgeGroups } from "./organicInsights-CrY7-aq4.mjs";
import { i as loadBulkSettings, n as applyBulkInsightsBatched, o as persistBulkResult, s as refreshLegacyAudienceRegions, t as applyBulkInsights } from "./bulkInsights-7_3Eh8-u.mjs";
import { B as ChevronDown, D as Heart, G as ArrowDown, H as BadgeCheck, O as Grid3x3, R as ChevronRight, S as Lock, T as Info, U as ArrowUp, V as Bookmark, W as ArrowLeft, _ as Play, g as Plus, m as Repeat2, s as Sun, t as X, u as Settings, y as Moon, z as ChevronLeft } from "../_libs/lucide-react.mjs";
import { n as playableVideoUrl } from "./videoUrls-DuDGlYIc.mjs";
import { a as normalizeReelData, i as generateRandomReel, n as formatViewsDisplay, r as generateMockReels, t as formatNumber } from "./mockData-X9rU4ALW.mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { s as stringType } from "../_libs/zod.mjs";
import { n as createSsrRpc, r as getDeviceId, t as checkAccessKey } from "./accessKeys.functions-DO7kP7Ek.mjs";
import { t as uploadToCloudinary } from "./cloudinary-Dj6pqrjT.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as scrapeInputSchema } from "./cloneLimits-Bfw8shfW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-F0eYzz-9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KeyGuard = ({ children }) => {
	const [checking, setChecking] = (0, import_react.useState)(true);
	const [valid, setValid] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const logout = (0, import_react.useCallback)((reason) => {
		localStorage.removeItem("access_key");
		if (reason) toast.error(reason);
		navigate({ to: "/key-login" });
	}, [navigate]);
	const checkKey = (0, import_react.useCallback)(async () => {
		const saved = localStorage.getItem("access_key");
		if (!saved) {
			navigate({ to: "/key-login" });
			return;
		}
		try {
			const parsed = JSON.parse(saved);
			const { key_id } = parsed;
			let data = null;
			let error = null;
			try {
				data = await checkAccessKey({ data: {
					key: key_id,
					device_id: getDeviceId()
				} });
			} catch (e) {
				error = e;
			}
			if (error || !data) {
				if (!valid) {
					setChecking(false);
					navigate({ to: "/key-login" });
				}
				return;
			}
			if (data.transient) {
				if (!valid) setTimeout(checkKey, 2e3);
				return;
			}
			if (data.valid !== true) {
				logout(data.reason || "Access revoked");
				return;
			}
			parsed.expires_at = data.expires_at ?? null;
			if (typeof data?.is_admin === "boolean") parsed.is_admin = data.is_admin;
			localStorage.setItem("access_key", JSON.stringify(parsed));
			setValid(true);
		} catch {
			logout("Invalid session");
			return;
		}
		setChecking(false);
	}, [
		logout,
		navigate,
		valid
	]);
	(0, import_react.useEffect)(() => {
		checkKey();
		const interval = setInterval(checkKey, 15e3);
		const handleFocus = () => checkKey();
		window.addEventListener("focus", handleFocus);
		return () => {
			clearInterval(interval);
			window.removeEventListener("focus", handleFocus);
		};
	}, [checkKey]);
	if (checking) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen bg-background" });
	if (!valid) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
};
var scrapeTikTok = createServerFn({ method: "POST" }).inputValidator((d) => scrapeInputSchema.parse(d)).handler(createSsrRpc("5fee6d8aa716e433c21da14eb4811681000274ca045429ac151e8e78ac1a0af7"));
/**
* Convert a TikTok API post into the app's ReelData shape so it slots into the
* existing UI/insights without changing component contracts.
*/
var apiPostToReel = (p, username) => {
	const views = p.stats.views || 0;
	const likes = p.stats.likes || 0;
	const comments = p.stats.comments || 0;
	const shares = p.stats.shares || 0;
	const saves = p.stats.saves || 0;
	return {
		id: p.id,
		title: p.title || p.description || "",
		description: p.description || p.title || "",
		tags: p.tags || [],
		thumbnail: p.thumbnail,
		videoUrl: p.videoUrl,
		duration: p.duration,
		createdAt: p.createdAt,
		music: p.music || "original sound",
		musicCover: p.musicCover || void 0,
		username: `@${username.replace(/^@/, "")}`,
		insights: {
			views,
			...reelViewerTypes(p.id),
			likes,
			comments,
			shares,
			saves,
			avgWatchTime: organicAvgWatchTime(p.id),
			totalPlayTime: organicTotalPlayTime(p.id),
			reachedAudience: Math.floor(views * .8),
			profileVisits: Math.floor(views * .03),
			followsFromPost: Math.floor(views * .003),
			watchedFull: organicWatchedFull(p.id),
			trafficSources: {
				forYouPage: 70,
				following: 15,
				profile: 7,
				search: 4,
				sounds: 2,
				hashtags: 2
			},
			audienceRegions: organicAudienceRegions(p.id),
			viewsByDay: organicViewsByDay(p.id, views),
			genderSplit: {
				male: 40,
				female: 55,
				other: 5
			},
			ageGroups: organicAgeGroups(p.id)
		}
	};
};
var isOn = (fill) => !!fill && fill !== "none";
var TTHomeIcon = ({ className, fill }) => isOn(fill) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	className,
	viewBox: "0 0 24 24",
	"aria-hidden": true,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
		fillRule: "evenodd",
		fill: "currentColor",
		d: "M10.6 2.7a2.2 2.2 0 0 1 2.8 0l7.2 6a2.6 2.6 0 0 1 .9 2v8.4A2.4 2.4 0 0 1 19.1 21.5H4.9a2.4 2.4 0 0 1-2.4-2.4v-8.4a2.6 2.6 0 0 1 .9-2zM12 13.2a1.2 1.2 0 0 0-1.2 1.2v3.4a1.2 1.2 0 0 0 2.4 0v-3.4a1.2 1.2 0 0 0-1.2-1.2z"
	})
}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	className,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinejoin: "round",
	strokeLinecap: "round",
	"aria-hidden": true,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11.2 3.6a1.3 1.3 0 0 1 1.6 0l7 5.8a1.8 1.8 0 0 1 .7 1.4v8.3a1.4 1.4 0 0 1-1.4 1.4H4.9a1.4 1.4 0 0 1-1.4-1.4v-8.3a1.8 1.8 0 0 1 .7-1.4z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 14.4v3.4" })]
});
var TTFriendsIcon = ({ className, fill }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	className,
	viewBox: "0 0 24 24",
	fill: isOn(fill) ? "currentColor" : "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": true,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "9",
			cy: "7.5",
			r: "3.6"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.5 20.5v-1.2a5.3 5.3 0 0 1 5.3-5.3h2.4a5.3 5.3 0 0 1 5.3 5.3v1.2z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "17.2",
			cy: "9.2",
			r: "2.6",
			fill: "none"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M18 14.3a4.3 4.3 0 0 1 4 4.3v1.9h-3.6",
			fill: "none"
		})
	]
});
var TTInboxIcon = ({ className, fill }) => {
	const on = isOn(fill);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M5.2 3.5h13.6a2.7 2.7 0 0 1 2.7 2.7v8.6a2.7 2.7 0 0 1-2.7 2.7h-7.6l-4.3 3.3v-3.3H5.2a2.7 2.7 0 0 1-2.7-2.7V6.2a2.7 2.7 0 0 1 2.7-2.7z",
			fill: on ? "currentColor" : "none"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M8.5 10.5h4.5",
			stroke: on ? "hsl(var(--background))" : "currentColor",
			strokeWidth: 2.2
		})]
	});
};
var TTProfileIcon = ({ className, fill }) => {
	const on = isOn(fill);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className,
		viewBox: "0 0 24 24",
		fill: on ? "currentColor" : "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "12",
			cy: "7.6",
			r: "4.3"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.8 21v-.6a6.4 6.4 0 0 1 6.4-6.4h3.6a6.4 6.4 0 0 1 6.4 6.4v.6z" })]
	});
};
var TTAddFriendIcon = ({ className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	className,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": true,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "9.5",
			cy: "7.5",
			r: "3.8"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2.5 21v-.8a6.5 6.5 0 0 1 9.4-5.8" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17.5 13.5v7M14 17h7" })
	]
});
var TTFootprintsIcon = ({ className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	className,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.8,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": true,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7.3 3.2c-2 0-3.3 2.2-3.3 5 0 2 .7 3.4 1.2 4.5.4.8 1.2 1 2 1h.6c.9 0 1.6-.5 1.8-1.3.4-1.3 1-2.6 1-4.4 0-2.8-1.3-4.8-3.3-4.8z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5.6 16.2h3.6v1.5a1.8 1.8 0 0 1-3.6 0z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16.7 6.2c2 0 3.3 2.2 3.3 5 0 2-.7 3.4-1.2 4.5-.4.8-1.2 1-2 1h-.6c-.9 0-1.6-.5-1.8-1.3-.4-1.3-1-2.6-1-4.4 0-2.8 1.3-4.8 3.3-4.8z" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14.8 19.2h3.6v1.2a1.8 1.8 0 0 1-3.6 0z" })
	]
});
var TTShareArrowIcon = ({ className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	className,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinejoin: "round",
	strokeLinecap: "round",
	"aria-hidden": true,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13.5 4.5 21.5 12l-8 7.5v-4.2C8.6 15.1 5.3 16.6 2.5 20c.6-5.6 3.7-10.2 11-11z" })
});
var TTMenuIcon = ({ className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	className,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2.2,
	strokeLinecap: "round",
	"aria-hidden": true,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 5.5h17M3.5 12h17M3.5 18.5h17" })
});
var CountBadge = ({ count, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	className: `absolute min-w-[20px] h-[20px] px-1 rounded-full bg-[hsl(var(--tiktok-red))] text-white text-[12px] font-bold leading-none flex items-center justify-center ${className}`,
	children: count
});
var TikTokDots$1 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "tiktok-loader my-4",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tiktok-dot tiktok-dot-cyan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tiktok-dot tiktok-dot-red" })]
});
var SkeletonCard$1 = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "w-full space-y-8 mt-4",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-4 px-1",
			children: [
				1,
				2,
				3,
				4
			].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 rounded-xl skeleton bg-muted/5" }, i))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-1",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-56 w-full rounded-2xl skeleton bg-muted/5" })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-1 space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-40 skeleton" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-44 w-full rounded-2xl skeleton bg-muted/5" })]
		})
	]
});
function ProfileAnalyticsPanel({ onClose }) {
	const [activeTab, setActiveTab] = (0, import_react.useState)("overview");
	const [timeFilter, setTimeFilter] = (0, import_react.useState)("7 days");
	const [dataStore, setDataStore] = (0, import_react.useState)(() => {
		const saved = typeof window === "undefined" ? null : localStorage.getItem("profile_analytics_data");
		if (saved) return JSON.parse(saved);
		return { "7 days": {
			overview: {
				selectedMetric: "post_views",
				metrics: {
					post_views: {
						val: "868",
						trend: "+868"
					},
					profile_views: {
						val: "6",
						trend: "+6"
					},
					likes: {
						val: "41",
						trend: "+41"
					},
					comments: {
						val: "0",
						trend: "0"
					},
					shares: {
						val: "1",
						trend: "+1"
					},
					rewards: {
						val: "$0.00",
						trend: "+$0.00"
					}
				},
				graphData: {
					post_views: [
						0,
						0,
						0,
						155,
						0,
						310,
						465
					],
					profile_views: [
						0,
						1,
						0,
						2,
						1,
						4,
						6
					],
					likes: [
						0,
						10,
						5,
						20,
						15,
						30,
						41
					],
					comments: [
						0,
						0,
						0,
						0,
						0,
						0,
						0
					],
					shares: [
						0,
						0,
						0,
						0,
						0,
						1,
						1
					],
					rewards: [
						0,
						0,
						0,
						0,
						0,
						0,
						0
					]
				},
				queries: [
					{
						label: "daniel allan concert",
						pct: "33.2%",
						active: true
					},
					{
						label: "daniel allan",
						pct: "16.7%",
						active: true
					},
					{
						label: "daniel allen colley",
						pct: "16.7%",
						active: true
					},
					{
						label: "Daniel allan",
						pct: "16.7%",
						active: true
					},
					{
						label: "death is no more motivation edit",
						pct: "16.7%",
						active: true
					}
				],
				topPosts: [
					{
						id: 1,
						title: "The future of trading is almost here best Ai Of 2026 #viralityflooz",
						views: "1,020 views in the last 28 days",
						date: "Posted on Jan 28"
					},
					{
						id: 2,
						title: "The future of trading is almost here best Ai Of 2026 #viralityflooz",
						views: "1,020 views in the last 28 days",
						date: "Posted on Jan 28"
					},
					{
						id: 3,
						title: "The future of trading is almost here best Ai Of 2026 #viralityflooz",
						views: "1,020 views in the last 28 days",
						date: "Posted on Jan 27"
					},
					{
						id: 4,
						title: "#howtogoviral #tiktoktips #girlssupportgirls #growontiktok #ho...",
						views: "208 views in the last 28 days",
						date: "3d ago"
					},
					{
						id: 5,
						title: "what I learned about the algo as a TikTok intern #howtogoviral2025 #gir...",
						views: "172 views in the last 28 days",
						date: "5d ago"
					}
				]
			},
			viewers: {
				selectedMetric: "total_viewers",
				insightTab: "gender",
				metrics: {
					total_viewers: {
						val: "3,224",
						trend: "-2,804 (-46.5%)"
					},
					new_viewers: {
						val: "3,213",
						trend: "-2,680 (-45.5%)"
					}
				},
				graphData: {
					total_viewers: [
						3224,
						0,
						0,
						0,
						0,
						0,
						200,
						100
					],
					new_viewers: [
						3213,
						0,
						0,
						0,
						0,
						0,
						100,
						50
					]
				},
				genderData: [
					{
						label: "Male",
						pct: "68%",
						color: "#00a1ff"
					},
					{
						label: "Female",
						pct: "30%",
						color: "#00a1ff66"
					},
					{
						label: "Other",
						pct: "2%",
						color: "#00a1ff1a"
					}
				]
			},
			inspiration: { topics: [
				{
					id: 1,
					text: "Pemakaman Vidi Aliando Digelar Di Jakarta",
					count: "918.7M"
				},
				{
					id: 2,
					text: "Konten Sule Soroti Rumah Duka Vidi Aldiano",
					count: "858.9M"
				},
				{
					id: 3,
					text: "Sosok Vidi Aldiano Di Mata Agnez Mo",
					count: "833.7M"
				},
				{
					id: 4,
					text: "Kematian Vidi Dikaitkan Dengan Ramalan Gumay",
					count: "831.5M"
				},
				{
					id: 5,
					text: "Nadin Amizah Ungkap Detik Terakhir Vidi",
					count: "778.1M"
				},
				{
					id: 6,
					text: "Deddy Hadir Di Pemakaman Vidi",
					count: "724.7M"
				},
				{
					id: 7,
					text: "Sule Membuat Vlog Di Rumah Duka Vidi",
					count: "702.3M"
				}
			] },
			followers: {
				selectedMetric: "total_followers",
				insightTab: "gender",
				metrics: {
					total_followers: {
						val: "18",
						trend: "All time"
					},
					net_followers: {
						val: "-1",
						trend: "-1"
					}
				},
				graphData: {
					total_followers: [
						18,
						18,
						18,
						18,
						18,
						17,
						17,
						17
					],
					net_followers: [
						0,
						0,
						0,
						0,
						0,
						-1,
						0,
						0
					]
				},
				genderData: [
					{
						label: "Male",
						pct: "68%",
						color: "#00a1ff"
					},
					{
						label: "Female",
						pct: "30%",
						color: "#00a1ff66"
					},
					{
						label: "Other",
						pct: "2%",
						color: "#00a1ff1a"
					}
				]
			},
			content: { videos: [
				{
					id: 1,
					date: "Mar 9",
					views: "1.2K",
					likes: "142",
					comments: "12"
				},
				{
					id: 2,
					date: "Mar 8",
					views: "904",
					likes: "91",
					comments: "4"
				},
				{
					id: 3,
					date: "Mar 7",
					views: "4.3K",
					likes: "330",
					comments: "35"
				}
			] }
		} };
	});
	const handleSave = () => {
		localStorage.setItem("profile_analytics_data", JSON.stringify(dataStore));
		setIsEditing(false);
	};
	const getFilterData = (filter) => {
		return dataStore[filter] || dataStore["7 days"];
	};
	const updateFilterData = (tab, newData) => {
		setDataStore((prev) => {
			const currentFilterData = prev[timeFilter] || JSON.parse(JSON.stringify(prev["7 days"]));
			return {
				...prev,
				[timeFilter]: {
					...currentFilterData,
					[tab]: {
						...currentFilterData[tab],
						...newData
					}
				}
			};
		});
	};
	const [showLocationsDetail, setShowLocationsDetail] = (0, import_react.useState)(false);
	const [isEditing, setIsEditing] = (0, import_react.useState)(false);
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const handleTabChange = (tab) => {
		if (tab === activeTab) return;
		setIsLoading(true);
		setTimeout(() => {
			setActiveTab(tab);
			setIsLoading(false);
		}, 450);
	};
	const handleFilterChange = (f) => {
		if (f === timeFilter) return;
		setIsLoading(true);
		setTimeout(() => {
			setTimeFilter(f);
			setIsLoading(false);
		}, 350);
	};
	const toggleEditMode = () => {
		setIsEditing((prev) => !prev);
		if (navigator.vibrate) navigator.vibrate(30);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[60] bg-background overflow-y-auto scroll-smooth scrollbar-hide text-foreground",
		onContextMenu: (e) => e.preventDefault(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-lg mx-auto min-h-screen flex flex-col bg-background shadow-2xl relative border-x border-border/50",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sticky top-0 bg-background z-20 border-b border-border",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between h-[52px] px-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: onClose,
									className: "p-1 -ml-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-7 h-7 text-foreground" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "flex-1 text-center font-black text-[17.5px] tracking-tight cursor-pointer select-none",
									onClick: toggleEditMode,
									children: isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary animate-pulse",
										children: "Edit Mode"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Analytics" })
								}),
								isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: handleSave,
									className: "bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-[13px] font-black shadow-lg shadow-primary/20",
									children: "Done"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-7" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-full overflow-hidden tab-shadow-right border-b border-border bg-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex w-full overflow-x-auto scrollbar-hide px-3 py-1 gap-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex whitespace-nowrap px-1 gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn$1, {
											label: "Inspiration",
											active: activeTab === "inspiration",
											onClick: () => handleTabChange("inspiration"),
											isEditing
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn$1, {
											label: "Overview",
											active: activeTab === "overview",
											onClick: () => handleTabChange("overview"),
											isEditing
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn$1, {
											label: "Content",
											active: activeTab === "content",
											onClick: () => handleTabChange("content"),
											isEditing
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn$1, {
											label: "Viewers",
											active: activeTab === "viewers",
											onClick: () => handleTabChange("viewers"),
											isEditing
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn$1, {
											label: "Followers",
											active: activeTab === "followers",
											onClick: () => handleTabChange("followers"),
											isEditing
										})
									]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-full overflow-hidden tab-shadow-right bg-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex w-full overflow-x-auto scrollbar-hide px-4 py-3 gap-2",
								children: [
									"7 days",
									"28 days",
									"60 days",
									"365 days",
									"Custom"
								].map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => handleFilterChange(f),
									className: `whitespace-nowrap px-[18px] py-[6px] rounded-full text-[14px] font-black transition-colors ${timeFilter === f ? "bg-foreground text-background" : "bg-muted text-foreground hover:bg-muted/80"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: f,
										isEditing
									})
								}, f))
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pb-20 flex-1 bg-card",
					children: [isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "loading-full-screen",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TikTokDots$1, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full space-y-4 px-6 mt-16 max-w-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonCard$1, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonCard$1, {})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: isLoading ? "opacity-0 invisible" : "opacity-100 visible transition-opacity duration-300",
						children: [
							activeTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OverviewContent, {
								isEditing,
								data: getFilterData(timeFilter).overview,
								onUpdate: (d) => updateFilterData("overview", d)
							}),
							activeTab === "viewers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewersContent, {
								isEditing,
								data: getFilterData(timeFilter).viewers,
								onUpdate: (d) => updateFilterData("viewers", d),
								onSeeMore: () => setShowLocationsDetail(true)
							}),
							activeTab === "inspiration" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspirationContent, {
								isEditing,
								data: getFilterData(timeFilter).inspiration,
								onUpdate: (d) => updateFilterData("inspiration", d)
							}),
							activeTab === "content" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentTabContent, {
								isEditing,
								data: getFilterData(timeFilter).content,
								onUpdate: (d) => updateFilterData("content", d)
							}),
							activeTab === "followers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FollowersContent, {
								isEditing,
								data: getFilterData(timeFilter).followers,
								onUpdate: (d) => updateFilterData("followers", d)
							})
						]
					})]
				}),
				showLocationsDetail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm overflow-y-auto scrollbar-hide flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-lg bg-background min-h-screen",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sticky top-0 bg-background z-10 border-b border-border flex items-center justify-between px-4 h-[52px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-[17.5px] font-black",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: "Locations",
										isEditing
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setShowLocationsDetail(false),
									className: "p-1 text-foreground hover:bg-muted rounded-full transition-colors",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-7 h-7" })
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5 space-y-[22px]",
							children: [[
								{
									label: "Nepal",
									pct: "45.6%"
								},
								{
									label: "United States",
									pct: "6.9%"
								},
								{
									label: "Germany",
									pct: "3.3%"
								},
								{
									label: "India",
									pct: "3.3%"
								},
								{
									label: "United Arab Emirates",
									pct: "2.9%"
								},
								{
									label: "Canada",
									pct: "2.6%"
								},
								{
									label: "France",
									pct: "2.3%"
								},
								{
									label: "United Kingdom",
									pct: "2.0%"
								},
								{
									label: "Ukraine",
									pct: "2.0%"
								},
								{
									label: "Philippines",
									pct: "1.6%"
								},
								{
									label: "Other",
									pct: "27.5%"
								}
							].map((loc, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: loc.label,
								pct: loc.pct,
								width: loc.pct,
								active: idx === 0 || idx === 10,
								isEditing
							}, idx)), isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "w-full mt-4 py-3 rounded-lg border border-dashed border-border text-muted-foreground font-bold text-[13px] hover:bg-muted/50",
								children: "+ Add location"
							})]
						})]
					})
				})
			]
		})
	});
}
var OverviewContent = ({ isEditing, data, onUpdate }) => {
	const selectedMetric = data.selectedMetric;
	const graphData = data.graphData;
	const queries = data.queries;
	const getLimit = (id) => {
		const values = graphData[id] || [];
		return Math.max(...values, 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-2.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[17px] font-black leading-tight",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Key metrics",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-[13.5px] mb-4 font-black uppercase tracking-tight",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Mar 3 - Mar 9",
							isEditing
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-1 mb-4",
						children: Object.entries(data.metrics).map(([key, m]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
							isEditing,
							id: key,
							label: key.replace("_", " "),
							selected: selectedMetric === key,
							val: m.val,
							trend: m.trend,
							onClick: () => onUpdate({ selectedMetric: key }),
							onUpdate: (nd) => {
								if (nd.val !== void 0) {
									const ratio = parseInputNumber(nd.val) / (parseInputNumber(m.val) || 1);
									const scaledGraphData = (graphData[key] || []).map((v) => Math.round(v * ratio));
									onUpdate({
										metrics: {
											...data.metrics,
											[key]: {
												...m,
												val: nd.val
											}
										},
										graphData: {
											...graphData,
											[key]: scaledGraphData
										}
									});
								} else onUpdate({ metrics: {
									...data.metrics,
									[key]: {
										...m,
										...nd
									}
								} });
							}
						}, key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-[160px] mt-4 select-none",
						children: [
							[
								getLimit(selectedMetric),
								Math.floor(getLimit(selectedMetric) * 2 / 3),
								Math.floor(getLimit(selectedMetric) / 3)
							].map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute right-0 text-[11px] text-muted-foreground/80 font-bold z-20",
								style: {
									top: `${i * 33}%`,
									transform: "translateY(-50%)"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: v,
									isEditing,
									id: `profile-y-label-${selectedMetric}-${i}`
								})
							}, i)),
							[
								0,
								33,
								66,
								100
							].map((pct) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute left-0 right-8 border-t border-dashed border-muted-foreground/20",
								style: { top: `${pct}%` }
							}, pct)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-[-24px] left-0 text-[11px] text-muted-foreground/60 font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: "Mar 3",
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-[-24px] right-8 text-[11px] text-muted-foreground/60 font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: "Mar 9",
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrawablePolygonGraph, {
								data: graphData[selectedMetric],
								onDataChange: (newData) => onUpdate({ graphData: {
									...graphData,
									[selectedMetric]: newData
								} }),
								maxVal: getLimit(selectedMetric),
								isEditing,
								gradientId: `grad-${selectedMetric}`,
								showTooltip: selectedMetric === "post_views"
							})
						]
					}),
					selectedMetric === "rewards" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "w-full mt-10 py-3.5 rounded-xl bg-muted text-foreground font-bold text-[14.5px] hover:bg-muted/80 flex items-center justify-center border border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "View rewards analytics",
							isEditing
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[17px] font-black",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Traffic source",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-[18px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrafficBar, {
							label: "For You",
							pct: "72%",
							active: true,
							isEditing
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrafficBar, {
							label: "Following",
							pct: "12%",
							isEditing
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrafficBar, {
							label: "Personal profile",
							pct: "8%",
							isEditing
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrafficBar, {
							label: "Search",
							pct: "4%",
							isEditing
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrafficBar, {
							label: "Other",
							pct: "2%",
							isEditing
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[17px] font-black",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Search queries",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-[18px]",
						children: queries.map((q, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrafficBar, {
							label: q.label,
							pct: q.pct,
							active: q.active,
							isEditing
						}, idx))
					}),
					isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => onUpdate({ queries: [...queries, {
							label: "New query",
							pct: "0%",
							active: true
						}] }),
						className: "w-full mt-6 py-3 rounded-lg border border-dashed border-border text-muted-foreground font-bold text-[13px] hover:bg-muted/50",
						children: "+ Add query"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616] text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[18px] font-black leading-tight",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Your top posts",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [data.topPosts.map((post, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground text-[13px] font-black mt-1 w-4 text-center leading-[1.3]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: post.id,
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-[72px] h-[96px] bg-muted rounded-lg overflow-hidden border border-border flex-shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: `https://picsum.photos/seed/studio-top-${post.id || idx + 1}/200/280`,
									alt: "",
									className: "absolute inset-0 w-full h-full object-cover",
									loading: "lazy"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage$1, {
									id: `overview_top_post_${idx}`,
									isEditing
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0 flex flex-col justify-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-[14.5px] font-bold text-foreground leading-[1.3] line-clamp-2 mb-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
											val: post.title,
											isEditing
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-[12px] font-bold leading-tight mb-0.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
											val: post.views,
											isEditing
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-[12px] font-bold leading-tight",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
											val: post.date,
											isEditing
										})
									})
								]
							})
						]
					}, idx)), isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => onUpdate({ topPosts: [...data.topPosts, {
							id: data.topPosts.length + 1,
							title: "New Top Post",
							views: "0 views",
							date: "Just now"
						}] }),
						className: "w-full mt-4 py-3 rounded-lg border border-dashed border-border text-muted-foreground font-bold text-[13px] hover:bg-muted/50",
						children: "+ Add post"
					})]
				})]
			})
		]
	});
};
var ViewersContent = ({ isEditing, data, onUpdate, onSeeMore }) => {
	const selectedMetric = data.selectedMetric;
	const insightTab = data.insightTab;
	const vGraphData = data.graphData;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-2.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[17px] font-black",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Key metrics",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-[13px] mb-4 font-black uppercase tracking-tight",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Feb 10 - Mar 9",
							isEditing
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2 mb-4",
						children: Object.entries(data.metrics).map(([key, m]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
							isEditing,
							id: key,
							label: key.replace("_", " "),
							selected: selectedMetric === key,
							val: m.val,
							trend: m.trend,
							onClick: () => onUpdate({ selectedMetric: key }),
							onUpdate: (nd) => onUpdate({ metrics: {
								...data.metrics,
								[key]: {
									...m,
									...nd
								}
							} })
						}, key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-[160px] mt-4 select-none",
						children: [
							[
								3501,
								2334,
								1167
							].map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute right-0 text-[11px] text-muted-foreground/50 font-bold",
								style: {
									top: `${i * 33}%`,
									transform: "translateY(-50%)"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: v,
									isEditing
								})
							}, i)),
							[
								0,
								33,
								66,
								100
							].map((pct) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute left-0 right-8 border-t border-dashed border-muted-foreground/15",
								style: { top: `${pct}%` }
							}, pct)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-[-24px] left-0 text-[11px] text-muted-foreground/50 font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: "Feb 10",
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-[-24px] right-8 text-[11px] text-muted-foreground/50 font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: "Mar 9",
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrawablePolygonGraph, {
								data: vGraphData[selectedMetric],
								onDataChange: (newData) => onUpdate({ graphData: {
									...vGraphData,
									[selectedMetric]: newData
								} }),
								maxVal: 3501,
								isEditing,
								gradientId: `vgrad-${selectedMetric}`
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[17px] font-black leading-tight",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Viewer insights",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 mb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTabBtn, {
								label: "Gender",
								active: insightTab === "gender",
								onClick: () => onUpdate({ insightTab: "gender" }),
								isEditing
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTabBtn, {
								label: "Age",
								active: insightTab === "age",
								onClick: () => onUpdate({ insightTab: "age" }),
								isEditing
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTabBtn, {
								label: "Locations",
								active: insightTab === "locations",
								onClick: () => onUpdate({ insightTab: "locations" }),
								isEditing
							})
						]
					}),
					insightTab === "gender" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full h-[180px] flex flex-col items-center justify-center mt-2 mb-2 select-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDonutChart, { segments: (data.genderData || [
							{
								label: "Male",
								pct: "68%",
								color: "#00a1ff"
							},
							{
								label: "Female",
								pct: "30%",
								color: "#00a1ff66"
							},
							{
								label: "Other",
								pct: "2%",
								color: "#00a1ff1a"
							}
						]).map((g) => ({
							value: parseFloat(g.pct.replace("%", "")) || 0,
							color: g.color || "#00a1ff"
						})) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-[1px] px-1",
						children: (data.genderData || [
							{
								label: "Male",
								pct: "68%",
								color: "#00a1ff"
							},
							{
								label: "Female",
								pct: "30%",
								color: "#00a1ff66"
							},
							{
								label: "Other",
								pct: "2%",
								color: "#00a1ff1a"
							}
						]).map((g, i, arr) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GenderRow, {
							color: g.color,
							label: g.label,
							pct: g.pct,
							isEditing,
							onUpdate: (v) => {
								const next = [...data.genderData || arr];
								next[i] = {
									...next[i],
									pct: v
								};
								onUpdate({ genderData: next });
							}
						}), i < arr.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] bg-border w-full my-3" })] }, i))
					})] }),
					insightTab === "age" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-[18px] px-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "18 - 24",
								pct: "53.2%",
								width: "53.2%",
								active: true,
								isEditing,
								hideChevron: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "25 - 34",
								pct: "37.1%",
								width: "37.1%",
								active: true,
								isEditing,
								hideChevron: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "35 - 44",
								pct: "5.9%",
								width: "5.9%",
								active: true,
								isEditing,
								hideChevron: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "45 - 54",
								pct: "2.7%",
								width: "2.7%",
								active: true,
								isEditing,
								hideChevron: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "55+",
								pct: "1.1%",
								width: "1.1%",
								active: true,
								isEditing,
								hideChevron: true
							})
						]
					}) }),
					insightTab === "locations" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-[18px] px-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "Nepal",
								pct: "45.6%",
								width: "45.6%",
								active: true,
								isEditing
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "United States",
								pct: "6.9%",
								width: "6.9%",
								active: true,
								isEditing
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "Germany",
								pct: "3.3%",
								width: "3.3%",
								active: true,
								isEditing
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "India",
								pct: "3.3%",
								width: "3.3%",
								active: true,
								isEditing
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationBar, {
								label: "United Arab Emirates",
								pct: "2.9%",
								width: "2.9%",
								active: true,
								isEditing
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onSeeMore,
						className: "w-full mt-6 py-3 rounded-xl bg-muted text-foreground font-bold text-[14.5px] hover:bg-muted/80 flex items-center justify-center border border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "See more",
							isEditing
						})
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[17px] font-black leading-tight",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Most active times",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "px-4 py-2 rounded-lg text-[13px] font-bold bg-muted text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Hours",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "px-4 py-2 rounded-lg text-[13px] font-bold bg-transparent text-muted-foreground/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Days",
								isEditing
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-foreground text-[14px] font-bold leading-[1.4] mb-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "In the last 7 days, your viewers were most active on Tuesday, between 4am to 5am.",
							isEditing
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-center gap-10 mb-8 font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5 text-muted-foreground/30" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground/30 text-[13px] uppercase tracking-wider",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: "Mar 10",
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-muted-foreground/30" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-[120px] select-none mt-2 px-2",
						children: [
							[
								24,
								18,
								12,
								6,
								0
							].map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute right-0 text-[11px] text-muted-foreground/60 font-bold",
								style: {
									top: `${i * 25}%`,
									transform: "translateY(-50%)"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: v,
									isEditing
								})
							}, i)),
							[
								0,
								25,
								50,
								75,
								100
							].map((pct) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute left-0 right-8 border-t border-dashed border-muted-foreground/20",
								style: { top: `${pct}%` }
							}, pct)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 right-8 flex items-end justify-between px-1",
								children: [
									12,
									11,
									13,
									10,
									15,
									18,
									1,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0,
									0
								].map((h, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-[8px] rounded-t-[1px] transition-colors ${idx === 5 ? "bg-accent-foreground/60" : "bg-muted-foreground/20"}`,
									style: { height: `${h / 24 * 100}%` },
									children: idx === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute bottom-[80%] left-1/2 -translate-x-1/2 z-10 pointer-events-none mb-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "bg-card rounded-lg border border-border p-2 shadow-xl flex flex-col items-start gap-0.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-foreground font-bold",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
														val: "5pm",
														isEditing
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-[1px] bg-border my-0.5" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[13px] text-foreground font-black leading-none",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
														val: "0",
														isEditing
													})
												})
											]
										})
									})
								}, idx))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute bottom-[-24px] left-0 right-8 flex justify-between text-[11px] text-muted-foreground/60 font-bold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: "12a",
										isEditing
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: "4a",
										isEditing
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: "8a",
										isEditing
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: "12p",
										isEditing
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: "4p",
										isEditing
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: "8p",
										isEditing
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[17px] font-bold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Creators your viewers also watched",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 px-[1px]" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-6 overflow-x-auto scrollbar-hide pb-2",
					children: [
						{
							name: "FallonTonight",
							followers: "28M followers"
						},
						{
							name: "Saturday Nig...",
							followers: "13M followers"
						},
						{
							name: "Blaseeeeeee...",
							followers: "5.2M followers"
						},
						{
							name: "Subway Sur...",
							followers: "11M followers"
						}
					].map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center min-w-[100px] text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-[82px] h-[82px] rounded-full overflow-hidden bg-muted mb-3 relative border border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: `https://i.pravatar.cc/200?u=${encodeURIComponent(c.name)}`,
									alt: c.name,
									className: "absolute inset-0 w-full h-full object-cover rounded-full"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage$1, {
									id: `viewers_creator_${i}`,
									isEditing,
									className: "rounded-full"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[14px] font-bold text-foreground mb-1 truncate w-full px-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: c.name,
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[12px] text-muted-foreground font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: c.followers,
									isEditing
								})
							})
						]
					}, i))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[17px] font-bold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Posts your viewers also viewed",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 px-[1px]" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-[14px] font-medium leading-relaxed",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
						val: "You'll be able to see this information once there's enough data for analysis.",
						isEditing
					})
				})]
			})
		]
	});
};
var InspirationContent = ({ isEditing, data, onUpdate }) => {
	const topics = data.topics;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4 animate-in fade-in duration-300",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-card px-4 py-5 relative overflow-hidden text-left border-t-[6px] border-[#f3f3f3] dark:border-[#161616]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-[20px] font-bold mb-1.5 text-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
						val: "Creation Inspiration",
						isEditing
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-[14px] mb-6 font-medium",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
						val: "Discover your next big idea!",
						isEditing
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex overflow-x-auto gap-2 mb-8 scrollbar-hide -mx-1 px-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "whitespace-nowrap px-[18px] py-[7.5px] rounded-full text-[14px] font-bold bg-foreground text-background shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Trending topics",
								isEditing
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "whitespace-nowrap px-[18px] py-[7.5px] rounded-full text-[14px] font-bold bg-muted text-foreground shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Similar posts",
								isEditing
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "whitespace-nowrap px-[18px] py-[7.5px] rounded-full text-[14px] font-bold bg-muted text-foreground shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Followers viewed",
								isEditing
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-[12.5px] mb-6 font-bold uppercase tracking-tight",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
						val: "Post on these topics for possible virality.",
						isEditing
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-[22px]",
					children: topics.map((topic, i) => {
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `w-[20px] h-[20px] text-[11px] font-black rounded-[4px] flex shrink-0 items-center justify-center mt-1.5 ${i === 0 ? "bg-[#ffcc00]" : i === 1 ? "bg-[#e5e5ea]" : i === 2 ? "bg-[#ff9500]" : "bg-muted"} ${i < 3 ? "text-black" : "text-foreground"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
										val: i + 1,
										isEditing
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1 min-w-0 pr-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-foreground font-bold text-[15.5px] leading-[1.3] mb-1.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
											val: topic.text,
											isEditing
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/30" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground text-[13px] font-bold",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
													val: topic.count,
													isEditing
												})
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-4 flex items-end gap-[1.5px]",
											children: [
												40,
												70,
												50,
												90,
												60
											].map((h, k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "w-[3px] bg-[#007aff]/30 rounded-full",
												style: { height: `${h}%` }
											}, k))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-[62px] h-[86px] rounded-lg bg-muted/30 flex-shrink-0 relative overflow-hidden border border-border/50",
									children: [!topic.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: `https://picsum.photos/seed/studio-insp-${i + 1}/200/280`,
										alt: "",
										className: "absolute inset-0 w-full h-full object-cover",
										loading: "lazy"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage$1, {
										src: topic.image,
										isEditing,
										onUpdate: (src) => {
											const next = [...topics];
											next[i] = {
												...next[i],
												image: src
											};
											onUpdate({ inspiration: {
												...data,
												topics: next
											} });
										}
									})]
								})
							]
						}, i);
					})
				}),
				isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => onUpdate({ topics: [...topics, {
						id: topics.length + 1,
						text: "New Trending Topic",
						count: "0"
					}] }),
					className: "w-full mt-10 py-3.5 rounded-xl border border-dashed border-border text-muted-foreground font-bold text-[14.5px] hover:bg-muted/50",
					children: "+ Add topic"
				})
			]
		})
	});
};
var ContentTabContent = ({ isEditing, data, onUpdate }) => {
	const videos = data.videos;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-4 animate-in fade-in duration-300",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616] text-left",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-[17px] font-bold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Video posts",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2 mb-6 overflow-x-auto scrollbar-hide",
					children: [
						"Most views",
						"Most new viewers",
						"Most likes",
						"Most shares"
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: `whitespace-nowrap px-4 py-2 rounded-lg text-[13.5px] font-bold ${t === "Most views" ? "bg-muted text-foreground" : "bg-transparent text-muted-foreground/50"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: t,
							isEditing
						})
					}, t))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-6",
					children: [videos.map((vid, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground text-[13px] font-black mt-1 w-4 text-center leading-[1.3]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: vid.id || idx + 1,
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative w-[74px] h-[100px] bg-muted/30 rounded-xl flex-shrink-0 overflow-hidden border border-border/50",
								children: [!vid.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: `https://picsum.photos/seed/studio-vid-${vid.id || idx + 1}/200/280`,
									alt: "",
									className: "absolute inset-0 w-full h-full object-cover",
									loading: "lazy"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage$1, {
									src: vid.image,
									isEditing,
									onUpdate: (src) => {
										const next = [...videos];
										next[idx] = {
											...next[idx],
											image: src
										};
										onUpdate({ videos: next });
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 min-w-0 flex flex-col justify-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-[14.5px] font-bold text-foreground leading-[1.3] line-clamp-2 mb-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
											val: vid.title || "The future of trading is almost here best Ai Of 2026 #viralityflooz",
											isEditing
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-[12px] font-bold leading-tight mb-0.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
											val: `${vid.views} views in the last 7 days`,
											isEditing
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground text-[12px] font-bold leading-tight",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
											val: vid.date,
											isEditing
										})
									})
								]
							})
						]
					}, idx)), isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => onUpdate({ videos: [...videos, {
							id: videos.length + 1,
							title: "New Video",
							date: "Just now",
							views: "0",
							likes: "0",
							comments: "0"
						}] }),
						className: "w-full py-3.5 rounded-xl border border-dashed border-border text-muted-foreground font-bold text-[14.5px] hover:bg-muted/50 mt-4",
						children: "+ Add video"
					})]
				})
			]
		})
	});
};
var FollowersContent = ({ isEditing, data, onUpdate }) => {
	const selectedMetric = data.selectedMetric;
	const insightTab = data.insightTab;
	const fGraphData = data.graphData;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 animate-in fade-in duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616] text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[17px] font-bold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Key metrics",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-[13px] mb-5 font-medium",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Mar 3 - Mar 9",
							isEditing
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2 mb-8",
						children: Object.entries(data.metrics).map(([key, m]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricCard, {
							isEditing,
							id: key,
							label: key.replace("_", " "),
							selected: selectedMetric === key,
							val: m.val,
							trend: m.trend,
							onClick: () => onUpdate({ selectedMetric: key }),
							onUpdate: (nd) => onUpdate({ metrics: {
								...data.metrics,
								[key]: {
									...m,
									...nd
								}
							} })
						}, key))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-[160px] mt-8 select-none",
						children: [
							[
								24,
								16,
								8
							].map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute right-0 text-[11px] text-muted-foreground font-bold",
								style: {
									top: `${i * 33}%`,
									transform: "translateY(-50%)"
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: v,
									isEditing
								})
							}, v)),
							[
								0,
								33,
								66,
								100
							].map((pct) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute left-0 right-8 border-t border-dashed border-border",
								style: { top: `${pct}%` }
							}, pct)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-[-24px] left-0 text-[11px] text-muted-foreground/50 font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: "Mar 3",
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-[-24px] right-8 text-[11px] text-muted-foreground/50 font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
									val: "Mar 9",
									isEditing
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrawablePolygonGraph, {
								data: fGraphData[selectedMetric],
								onDataChange: (newData) => onUpdate({ graphData: {
									...fGraphData,
									[selectedMetric]: newData
								} }),
								maxVal: 24,
								isEditing,
								gradientId: `fgrad-${selectedMetric}`
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616] text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[17px] font-bold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Follower insights",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground/30 px-[1px]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 mb-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTabBtn, {
								label: "Gender",
								active: insightTab === "gender",
								onClick: () => onUpdate({ insightTab: "gender" }),
								isEditing
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTabBtn, {
								label: "Age",
								active: insightTab === "age",
								onClick: () => onUpdate({ insightTab: "age" }),
								isEditing
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTabBtn, {
								label: "Locations",
								active: insightTab === "locations",
								onClick: () => onUpdate({ insightTab: "locations" }),
								isEditing
							})
						]
					}),
					insightTab === "gender" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "animate-in fade-in duration-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-full h-[180px] flex flex-col items-center justify-center mt-2 mb-2 select-none",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDonutChart, { segments: (data.genderData || [
								{
									label: "Male",
									pct: "68%",
									color: "#00a1ff"
								},
								{
									label: "Female",
									pct: "30%",
									color: "#00a1ff66"
								},
								{
									label: "Other",
									pct: "2%",
									color: "#00a1ff1a"
								}
							]).map((g) => ({
								value: parseFloat(g.pct.replace("%", "")) || 0,
								color: g.color || "#00a1ff"
							})) })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-[1px] px-1",
							children: (data.genderData || [
								{
									label: "Male",
									pct: "68%",
									color: "#00a1ff"
								},
								{
									label: "Female",
									pct: "30%",
									color: "#00a1ff66"
								},
								{
									label: "Other",
									pct: "2%",
									color: "#00a1ff1a"
								}
							]).map((g, i, arr) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GenderRow, {
								color: g.color,
								label: g.label,
								pct: g.pct,
								isEditing,
								onUpdate: (v) => {
									const next = [...data.genderData || arr];
									next[i] = {
										...next[i],
										pct: v
									};
									onUpdate({ genderData: next });
								}
							}), i < arr.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[1px] bg-border w-full my-3" })] }, i))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card px-4 py-4 border-t-[6px] border-[#f3f3f3] dark:border-[#161616] text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-[17px] font-black leading-tight",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Most active times",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground px-[1px]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "px-4 py-2 rounded-lg text-[13px] font-bold bg-muted text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Hours",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "px-4 py-2 rounded-lg text-[13px] font-bold bg-transparent text-muted-foreground/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
								val: "Days",
								isEditing
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-[13.5px] font-bold leading-[1.4] mb-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
							val: "Information will be displayed when there is enough data.",
							isEditing
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-dashed border-border w-full mb-4" })
				]
			})
		]
	});
};
var HalfDonutChart = ({ segments }) => {
	const radius = 80;
	const strokeWidth = 28;
	const center = 100;
	const circumference = Math.PI * radius;
	const total = segments.reduce((acc, s) => acc + s.value, 0) || 1;
	let currentOffset = 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 200 110",
		className: "w-[240px] h-[130px] overflow-visible",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: `M 20 ${center} A ${radius} ${radius} 0 0 1 180 ${center}`,
			fill: "none",
			stroke: "currentColor",
			strokeWidth,
			strokeLinecap: "butt",
			className: "text-foreground/10"
		}), segments.map((s, i) => {
			const sliceLength = s.value / total * circumference;
			const strokeDasharray = `${sliceLength + .5} ${circumference * 2}`;
			const dashOffset = currentOffset;
			currentOffset -= sliceLength;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: `M 20 ${center} A ${radius} ${radius} 0 0 1 180 ${center}`,
				fill: "none",
				stroke: s.color,
				strokeWidth,
				strokeDasharray,
				strokeDashoffset: dashOffset,
				strokeLinecap: "butt",
				style: {
					transformOrigin: "center",
					transform: "rotate(0deg)"
				}
			}, i);
		})]
	});
};
var GenderRow = ({ color, label, pct, isEditing, onUpdate, className = "", showChevron = false }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: `flex items-center justify-between py-1 ${className}`,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-[8px] h-[8px] rounded-full",
			style: { backgroundColor: color }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[15px] font-bold text-foreground truncate",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
				val: label,
				isEditing
			})
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[15px] font-black text-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
				val: pct,
				isEditing,
				onUpdate
			})
		}), showChevron && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-muted-foreground/30" })]
	})]
});
var EditableVal$1 = ({ val, isEditing, className = "", onUpdate, id }) => {
	const getInitialVal = () => {
		if (onUpdate) return val;
		try {
			const saved = localStorage.getItem("tiktok_overrides");
			if (saved) {
				const overrides = JSON.parse(saved);
				const overrideKey = id || String(val);
				if (overrides[overrideKey] !== void 0) return overrides[overrideKey];
			}
		} catch (e) {}
		return val;
	};
	const [internalVal, setInternalVal] = (0, import_react.useState)(getInitialVal);
	(0, import_react.useEffect)(() => {
		if (onUpdate) setInternalVal(val);
		else setInternalVal(getInitialVal());
	}, [
		val,
		onUpdate,
		id
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		contentEditable: isEditing,
		suppressContentEditableWarning: true,
		onPointerDown: (e) => {
			if (isEditing) e.stopPropagation();
		},
		onBlur: (e) => {
			const text = e.currentTarget.textContent || "";
			setInternalVal(text);
			if (onUpdate) onUpdate(text);
			else try {
				const saved = localStorage.getItem("tiktok_overrides");
				const overrides = saved ? JSON.parse(saved) : {};
				overrides[id || String(val)] = text;
				localStorage.setItem("tiktok_overrides", JSON.stringify(overrides));
			} catch (err) {}
		},
		className: `outline-none transition-all ${isEditing ? "border border-dashed border-[#fe2c55] text-foreground bg-[#fe2c55]/5 rounded px-1" : ""} ${className}`,
		children: internalVal
	});
};
var DrawablePolygonGraph = ({ data, onDataChange, maxVal, isEditing, gradientId, showTooltip = false }) => {
	const svgRef = (0, import_react.useRef)(null);
	const isDrawing = (0, import_react.useRef)(false);
	const getPt = (e) => {
		if (!svgRef.current) return null;
		const rect = svgRef.current.getBoundingClientRect();
		const x = (e.clientX - rect.left) / rect.width * 300;
		const y = (e.clientY - rect.top) / rect.height * 100;
		return {
			x: Math.max(0, Math.min(300, x)),
			y: Math.max(0, Math.min(100, y))
		};
	};
	const updatePt = (e) => {
		const pt = getPt(e);
		if (pt) {
			const idx = Math.min(data.length - 1, Math.max(0, Math.round(pt.x / 300 * (data.length - 1))));
			const val = Math.max(0, Math.round((100 - pt.y) / 100 * maxVal));
			const next = [...data];
			next[idx] = val;
			onDataChange(next);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 w-[calc(100%-32px)] h-full overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			ref: svgRef,
			className: `absolute inset-0 w-full h-full overflow-visible ${isEditing ? "touch-none cursor-crosshair" : "pointer-events-none"}`,
			viewBox: "0 0 300 100",
			preserveAspectRatio: "none",
			onPointerDown: (e) => {
				if (!isEditing) return;
				isDrawing.current = true;
				e.target.setPointerCapture(e.pointerId);
				updatePt(e);
				e.stopPropagation();
			},
			onPointerMove: (e) => {
				if (!isEditing || !isDrawing.current) return;
				updatePt(e);
				e.stopPropagation();
			},
			onPointerUp: (e) => {
				isDrawing.current = false;
				e.target.releasePointerCapture(e.pointerId);
			},
			onPointerCancel: () => {
				isDrawing.current = false;
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: gradientId,
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "#00a1ff",
						stopOpacity: "0.3"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "#00a1ff",
						stopOpacity: "0"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: `0,100 ${data.map((v, i) => `${i / (data.length - 1) * 300},${100 - v / maxVal * 100}`).join(" ")} 300,100`,
					fill: `url(#${gradientId})`
				}),
				data.map((v, i) => {
					const x = i / (data.length - 1) * 300;
					const y = 100 - v / maxVal * 100;
					if (i === 0) return null;
					const prevX = (i - 1) / (data.length - 1) * 300;
					const prevY = 100 - data[i - 1] / maxVal * 100;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: prevX,
						y1: prevY,
						x2: x,
						y2: y,
						stroke: "#00a1ff",
						strokeWidth: "2.5"
					}, `line-${i}`);
				}),
				data.map((v, i) => {
					const x = i / (data.length - 1) * 300;
					const y = 100 - v / maxVal * 100;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: x,
						cy: y,
						r: "2",
						fill: "#ffffff",
						stroke: "#00a1ff",
						strokeWidth: "1.5"
					}, `point-${i}`);
				})
			]
		}), showTooltip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute right-[100px] bottom-[40px] z-10 pointer-events-none sm:pointer-events-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-card rounded-lg border border-border p-2 shadow-xl flex flex-col items-start gap-0.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] text-muted-foreground font-bold uppercase",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
						val: "Mar 7",
						isEditing
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[13px] text-foreground font-black leading-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
						val: "$0.00",
						isEditing
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[1.5px] h-[70px] bg-border mx-auto mt-1" })]
		})]
	});
};
var TabBtn$1 = ({ label, active, onClick, dot, isEditing }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
	onClick,
	className: "relative pb-3 pt-1 whitespace-nowrap",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `text-[15.5px] font-black ${active ? "text-foreground" : "text-muted-foreground"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
				val: label,
				isEditing
			})
		}),
		dot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-1 -right-2 w-1.5 h-1.5 bg-[#fe2c55] rounded-full" }),
		active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[-1px] left-0 right-0 h-[3px] bg-foreground rounded-t-sm" })
	]
});
var SubTabBtn = ({ label, active, onClick, isEditing }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
	onClick,
	className: `px-[18px] py-[7px] rounded-full text-[14px] font-bold ${active ? "bg-foreground text-background" : "bg-muted text-foreground"}`,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
		val: label,
		isEditing
	})
});
var MetricCard = ({ id, label, selected, val, trend, onClick, isEditing, onUpdate }) => {
	const [currentTrend, setCurrentTrend] = (0, import_react.useState)(trend);
	const getTrendType = (t) => {
		if (t.startsWith("+")) return "up";
		if (t.startsWith("-")) return "down";
		return "neutral";
	};
	const trendType = getTrendType(currentTrend);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		className: `p-4 rounded-2xl border text-left flex flex-col justify-between min-h-[105px] ${selected ? "bg-[#e9f8ff] border-[#bae5f8] dark:bg-[#00a1ff20] dark:border-[#00a1ff40]" : "border-border bg-card"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[13px] text-foreground/60 font-black capitalize tracking-tight",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
				val: label,
				isEditing,
				onUpdate: (v) => onUpdate?.({ label: v })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[22px] font-black mt-1 leading-tight text-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
				val,
				isEditing,
				onUpdate: (v) => onUpdate?.({ val: v })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1 mt-1",
			children: [
				trendType === "up" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-accent rounded-full w-[15px] h-[15px] flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
						className: "w-[10px] h-[10px] text-accent-foreground",
						strokeWidth: 4
					})
				}),
				trendType === "down" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-muted rounded-full w-[15px] h-[15px] flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
						className: "w-[10px] h-[10px] text-muted-foreground",
						strokeWidth: 4
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `text-[12px] font-bold ${trendType === "up" ? "text-[#00b2c1]" : trendType === "down" ? "text-muted-foreground" : "text-muted-foreground/50"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
						val: trend,
						isEditing,
						onUpdate: (v) => {
							setCurrentTrend(v);
							onUpdate?.({ trend: v });
						}
					})
				})
			]
		})] })]
	});
};
var TrafficBar = ({ label, pct, active = false, isEditing }) => {
	const [currentPct, setCurrentPct] = (0, import_react.useState)(pct);
	const [barWidth, setBarWidth] = (0, import_react.useState)(pct);
	const handleUpdate = (v) => {
		setCurrentPct(v);
		const num = parseFloat(v.replace("%", ""));
		if (!isNaN(num)) setBarWidth(`${num}%`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between items-center text-[15px] mb-2 font-bold",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-foreground shrink-0 pr-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
				val: label,
				isEditing
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-foreground font-black",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
				val: currentPct,
				isEditing,
				onUpdate: handleUpdate
			})
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-[12px] bg-[#e5e7eb] dark:bg-[#2a2a2a] overflow-hidden mt-1.5 relative",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full bg-[#00a1ff] absolute left-0 top-0 transition-all duration-300",
			style: { width: barWidth }
		})
	})] });
};
var LocationBar = ({ label, pct, width, active = false, isEditing, hideChevron = false }) => {
	const [currentPct, setCurrentPct] = (0, import_react.useState)(pct);
	const [barWidth, setBarWidth] = (0, import_react.useState)(width);
	const handleUpdate = (v) => {
		setCurrentPct(v);
		const num = parseFloat(v.replace("%", ""));
		if (!isNaN(num)) setBarWidth(`${num}%`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between items-center text-[15px] mb-2 font-black",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-foreground truncate pr-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
				val: label,
				isEditing
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 shrink-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-foreground font-black",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal$1, {
					val: currentPct,
					isEditing,
					onUpdate: handleUpdate
				})
			}), !hideChevron && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
				className: "w-4 h-4 text-muted-foreground/60",
				strokeWidth: 3
			})]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full h-[12px] bg-[#e5e7eb] dark:bg-[#2a2a2a] overflow-hidden mt-1.5 relative",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full bg-[#00a1ff] absolute left-0 top-0 transition-all duration-300",
			style: { width: barWidth }
		})
	})] });
};
var EditableImage$1 = ({ src, isEditing, className = "", onUpdate, id }) => {
	const getInitialVal = () => {
		if (onUpdate) return src || "";
		try {
			const saved = localStorage.getItem("tiktok_image_overrides");
			if (saved) {
				const overrides = JSON.parse(saved);
				if (id && overrides[id] !== void 0) return overrides[id];
			}
		} catch (e) {}
		return src || "";
	};
	const [internalSrc, setInternalSrc] = (0, import_react.useState)(getInitialVal);
	const [isUploading, setIsUploading] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (onUpdate) setInternalSrc(src || "");
		else setInternalSrc(getInitialVal());
	}, [
		src,
		onUpdate,
		id
	]);
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (file) {
			const preview = URL.createObjectURL(file);
			setInternalSrc(preview);
			if (onUpdate) onUpdate(preview);
			setIsUploading(true);
			try {
				const res = await uploadToCloudinary(file);
				setInternalSrc(res.secure_url);
				if (onUpdate) onUpdate(res.secure_url);
				else if (id) {
					const saved = localStorage.getItem("tiktok_image_overrides");
					const overrides = saved ? JSON.parse(saved) : {};
					overrides[id] = res.secure_url;
					localStorage.setItem("tiktok_image_overrides", JSON.stringify(overrides));
				}
			} catch (err) {
				console.error(err);
			}
			setIsUploading(false);
			e.target.value = "";
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `absolute inset-0 z-10 flex items-center justify-center transition-all ${className} ${isEditing ? "cursor-pointer hover:bg-foreground/10 bg-black/10" : ""}`,
		onClick: () => {
			if (isEditing) fileInputRef.current?.click();
		},
		children: internalSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: internalSrc,
			alt: "",
			className: "w-full h-full object-cover"
		}) : isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-1 opacity-60",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-5 h-5 border-[1.5px] border-foreground rounded-sm flex items-center justify-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[1px] h-2 bg-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-[1px] bg-foreground absolute" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[9px] font-black uppercase tracking-tighter",
				children: isUploading ? "..." : "Edit"
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type: "file",
		accept: "image/*",
		ref: fileInputRef,
		className: "hidden",
		onChange: handleFileChange
	})] });
};
var TikTokDots = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "tiktok-loader my-4",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tiktok-dot tiktok-dot-cyan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tiktok-dot tiktok-dot-red" })]
});
var SkeletonCard = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "w-full space-y-8",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-3 gap-3",
		children: [
			1,
			2,
			3
		].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20 bg-muted/10 rounded-xl skeleton" }, i))
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-5 w-32 skeleton mb-4" }), [
			1,
			2,
			3,
			4
		].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-12 h-12 rounded-full skeleton shrink-0" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-3/4 skeleton" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-1/2 skeleton opacity-50" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-16 rounded-full skeleton shrink-0" })
			]
		}, i))]
	})]
});
function TikTokStudioPanel({ onClose }) {
	const [showAnalytics, setShowAnalytics] = (0, import_react.useState)(false);
	const [isEditing, setIsEditing] = (0, import_react.useState)(false);
	const [isLoading, setIsLoading] = (0, import_react.useState)(false);
	const toggleEditMode = () => {
		setIsEditing((prev) => !prev);
		if (navigator.vibrate) navigator.vibrate(30);
	};
	if (showAnalytics) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileAnalyticsPanel, { onClose: () => setShowAnalytics(false) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[60] bg-background overflow-y-auto scrollbar-hide text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "sticky top-0 bg-background z-20 border-b border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between h-[52px] px-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-1 -ml-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-7 h-7 text-foreground" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-center font-bold text-[17.5px] tracking-tight cursor-pointer select-none",
						onClick: toggleEditMode,
						children: isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary animate-pulse",
							children: "Edit Mode"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
							val: "TikTok Studio",
							isEditing
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "p-1 -mr-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {
							className: "w-6 h-6 text-foreground",
							strokeWidth: 1.5
						})
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-3 pb-12 space-y-[12px] animate-in slide-in-from-bottom-4 duration-500",
			onContextMenu: (e) => e.preventDefault(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card rounded-[14px] p-4 cursor-pointer relative border border-border active:bg-muted/50 transition-colors",
					onClick: () => {
						if (!isEditing) {
							setIsLoading(true);
							setTimeout(() => {
								setShowAnalytics(true);
								setIsLoading(false);
							}, 450);
						}
					},
					children: [
						isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "loading-full-screen",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TikTokDots, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full space-y-4 px-8 mt-16 max-w-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonCard, {})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-center mb-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[17.5px] font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: "Analytics",
									isEditing
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5.5 h-5.5 text-muted-foreground/30" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted-foreground text-[13.5px] mb-3 font-medium",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "Post views",
												isEditing
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-foreground font-black text-[23.5px] mb-1.5 leading-none",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "868",
												isEditing
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted-foreground/30 text-[12.5px] font-bold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "0% 7d",
												isEditing
											})
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted-foreground text-[13.5px] mb-3 font-medium",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "Net followers",
												isEditing
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-foreground font-black text-[23.5px] mb-1.5 leading-none",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "-1",
												isEditing
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-muted-foreground/30 text-[12.5px] font-bold flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] transform translate-y-[0.5px]",
												children: "▼"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "5% 7d",
												isEditing
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted-foreground text-[13.5px] mb-3 font-medium",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "Likes",
												isEditing
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-foreground font-black text-[23.5px] mb-1.5 leading-none",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "41",
												isEditing
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-muted-foreground/30 text-[12.5px] font-bold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "0% 7d",
												isEditing
											})
										})
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card rounded-[14px] p-2.5 flex items-center gap-3 border border-border active:bg-muted/50 transition-colors",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-[62px] h-[62px] bg-background rounded-[14px] flex-shrink-0 relative overflow-hidden flex items-center justify-center border border-border group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage, {
								id: "promo_banner",
								isEditing
							}), !isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center justify-center bg-black w-full h-full relative p-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative w-9 h-9 flex items-center justify-center mb-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										viewBox: "0 0 24 24",
										className: "w-full h-full",
										fill: "white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.59-.98v7.59c0 5.29-4.39 8.6-8.88 5.85-3.08-1.89-4.22-6.15-2.03-9.15 1.56-2.26 4.67-3.08 7.15-1.99.37.16.71.37 1.02.63V.02z" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute bottom-0 w-full bg-white h-[16px] flex items-center justify-center shadow-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-black text-[9px] font-black uppercase tracking-[-0.2px]",
										children: "Studio"
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 pr-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px] leading-[1.35] text-foreground font-bold mb-0.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: "Post when the time is right with Scheduled Posts on the TikTok Studio a...",
									isEditing
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px] text-primary font-black mt-1",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: "Download",
									isEditing
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-shrink-0 w-[64px] h-[64px] bg-green-500/10 rounded-lg overflow-hidden border border-border opacity-50 relative",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1 right-1 w-2 h-2 rounded-full bg-green-500 blur-[1px]" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-card rounded-[14px] p-4 border border-border",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex justify-between items-center mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[17.5px] font-bold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: "Inspiration",
									isEditing
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5.5 h-5.5 text-muted-foreground/30" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex overflow-x-auto gap-2 mb-7 scrollbar-hide -mx-1 px-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "whitespace-nowrap px-[18.5px] py-[8.5px] rounded-full text-[14px] font-bold bg-foreground text-background shrink-0 transition-opacity",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
										val: "Trending creators",
										isEditing
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "whitespace-nowrap px-[18.5px] py-[8.5px] rounded-full text-[14px] font-bold bg-muted text-foreground shrink-0 transition-opacity",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
										val: "Trending posts",
										isEditing
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "whitespace-nowrap px-[18.5px] py-[8.5px] rounded-full text-[14px] font-bold bg-muted text-foreground shrink-0 transition-opacity",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
										val: "Followers viewe...",
										isEditing
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-[21px]",
							children: [
								{
									id: 1,
									name: "ronielsouza559",
									followers: "1.1M"
								},
								{
									id: 2,
									name: "Solo Wild",
									followers: "1.5M"
								},
								{
									id: 3,
									name: "DoubleBite",
									followers: "365.6K"
								},
								{
									id: 4,
									name: "Cat Mind",
									followers: "578.1K"
								},
								{
									id: 5,
									name: "Mundos Salvajes",
									followers: "591K"
								}
							].map((creator, i) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-[22px] h-[22px] text-[11px] font-black rounded-[4px] flex shrink-0 items-center justify-center ${i === 0 ? "bg-[#ffcc00]" : i === 1 ? "bg-[#ced4da]" : i === 2 ? "bg-[#ff9500]" : "bg-[#3a3a3c]"} ${i < 3 ? "text-black" : "text-white"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: creator.id,
												isEditing
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "w-[50px] h-[50px] rounded-full bg-muted flex-shrink-0 relative overflow-hidden border border-border",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: `https://i.pravatar.cc/150?u=${encodeURIComponent(creator.name)}`,
												alt: creator.name,
												className: "w-full h-full object-cover",
												loading: "lazy"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage, {
												id: `studio_creator_${creator.id}`,
												isEditing,
												className: "rounded-full"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1 min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-foreground font-bold text-[15.5px] leading-none mb-1.5 truncate",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
													val: creator.name,
													isEditing
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-muted-foreground text-[13.5px] font-bold",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
													val: `${creator.followers} followers`,
													isEditing
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "bg-primary text-primary-foreground px-[22px] py-[8.5px] rounded-full font-black text-[14px] shrink-0 active:scale-95 transition-all",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "Follow",
												isEditing
											})
										})
									]
								}, creator.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "w-full mt-10 py-[14px] rounded-xl bg-muted text-foreground font-black text-[14.5px] active:bg-muted/50 transition-all border border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: "Get more inspiration",
								isEditing
							})
						})
					]
				})
			]
		})]
	});
}
var EditableVal = ({ val, isEditing, className = "", onUpdate, id }) => {
	const getInitialVal = () => {
		if (onUpdate || typeof window === "undefined") return val;
		try {
			const saved = localStorage.getItem("tiktok_overrides");
			if (saved) {
				const overrides = JSON.parse(saved);
				const overrideKey = id || String(val);
				if (overrides[overrideKey] !== void 0) return overrides[overrideKey];
			}
		} catch (e) {}
		return val;
	};
	const [internalVal, setInternalVal] = (0, import_react.useState)(getInitialVal);
	(0, import_react.useEffect)(() => {
		if (onUpdate) setInternalVal(val);
		else setInternalVal(getInitialVal());
	}, [
		val,
		onUpdate,
		id
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		contentEditable: isEditing,
		suppressContentEditableWarning: true,
		onPointerDown: (e) => {
			if (isEditing) e.stopPropagation();
		},
		onBlur: (e) => {
			const text = e.currentTarget.textContent || "";
			setInternalVal(text);
			if (onUpdate) onUpdate(text);
			else try {
				const saved = localStorage.getItem("tiktok_overrides");
				const overrides = saved ? JSON.parse(saved) : {};
				overrides[id || String(val)] = text;
				localStorage.setItem("tiktok_overrides", JSON.stringify(overrides));
			} catch (err) {}
		},
		className: `outline-none transition-colors ${isEditing ? "border-b border-dashed border-[#69c0ff] text-[#69c0ff] bg-[#69c0ff]/10 rounded px-1 min-w-[10px] inline-block whitespace-pre-wrap" : ""} ${className}`,
		children: internalVal
	});
};
var EditableImage = ({ src, isEditing, className = "", onUpdate, id }) => {
	const getInitialVal = () => {
		if (onUpdate || typeof window === "undefined") return src || "";
		try {
			const saved = localStorage.getItem("tiktok_image_overrides");
			if (saved) {
				const overrides = JSON.parse(saved);
				if (id && overrides[id] !== void 0) return overrides[id];
			}
		} catch (e) {}
		return src || "";
	};
	const [internalSrc, setInternalSrc] = (0, import_react.useState)(getInitialVal);
	const [isUploading, setIsUploading] = (0, import_react.useState)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (onUpdate) setInternalSrc(src || "");
		else setInternalSrc(getInitialVal());
	}, [
		src,
		onUpdate,
		id
	]);
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		if (file) {
			const preview = URL.createObjectURL(file);
			setInternalSrc(preview);
			if (onUpdate) onUpdate(preview);
			setIsUploading(true);
			try {
				const res = await uploadToCloudinary(file);
				setInternalSrc(res.secure_url);
				if (onUpdate) onUpdate(res.secure_url);
				else if (id) {
					const saved = localStorage.getItem("tiktok_image_overrides");
					const overrides = saved ? JSON.parse(saved) : {};
					overrides[id] = res.secure_url;
					localStorage.setItem("tiktok_image_overrides", JSON.stringify(overrides));
				}
			} catch (err) {
				console.error(err);
			}
			setIsUploading(false);
			e.target.value = "";
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `absolute inset-0 z-0 flex items-center justify-center ${className} ${isEditing ? "cursor-pointer hover:bg-white/20 bg-black/50" : ""}`,
		onClick: () => {
			if (isEditing) fileInputRef.current?.click();
		},
		children: internalSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: internalSrc,
			alt: "",
			className: "w-full h-full object-cover"
		}) : isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-col items-center gap-0.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-white/90 text-[10px] text-center font-bold px-1.5 py-0.5 rounded bg-[#fe2c55] shadow-sm",
				children: isUploading ? "..." : "Img"
			})
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type: "file",
		accept: "image/*",
		ref: fileInputRef,
		className: "hidden",
		onChange: handleFileChange
	})] });
};
var tiktokUsernameSchema = stringType().trim().transform((v) => v.replace(/^@/, "")).pipe(stringType().min(2, "Username must be at least 2 characters").max(24, "Username must be 24 characters or fewer").regex(/^[A-Za-z0-9._]+$/, "Only letters, numbers, '.' and '_' are allowed").refine((v) => !v.startsWith(".") && !v.endsWith("."), "Username can't start or end with a dot").refine((v) => !v.includes(".."), "Username can't contain consecutive dots"));
var validateTikTokUsername = (raw) => {
	const result = tiktokUsernameSchema.safeParse(raw);
	if (result.success) return {
		ok: true,
		value: result.data
	};
	return {
		ok: false,
		error: result.error.issues[0]?.message || "Invalid username"
	};
};
var ProfileHeader = ({ reels, activeTab, onTabChange, onSetReels, onOpenBulkSettings }) => {
	const computedLikes = reels.reduce((sum, r) => sum + r.insights.likes, 0);
	const [profile, setProfile] = (0, import_react.useState)(() => {
		const defaults = {
			username: "extipsinghtpro.store",
			displayName: "Larp Insight",
			bio: "Powerful tools by Larp Insight to customize, manage, and transform your social media insights."
		};
		const saved = typeof window === "undefined" ? null : localStorage.getItem("user_profile");
		if (saved) {
			const parsed = JSON.parse(saved);
			if (typeof parsed.bioLink === "string" && parsed.bioLink.replace(/^https?:\/\//i, "").replace(/\/$/, "") === "extipsinghtpro.store") delete parsed.bioLink;
			else if (typeof parsed.bioLink !== "string") delete parsed.bioLink;
			if (parsed.username === "officialzyrozo") return {
				...parsed,
				...defaults
			};
			return parsed;
		}
		return {
			...defaults,
			statusText: "On your mind...",
			followers: "59",
			following: reels.length.toString()
		};
	});
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [editForm, setEditForm] = (0, import_react.useState)(profile);
	const [postCount, setPostCount] = (0, import_react.useState)(reels.length.toString());
	const [showAnalytics, setShowAnalytics] = (0, import_react.useState)(false);
	const [isUploadingAvatar, setIsUploadingAvatar] = (0, import_react.useState)(false);
	const [isFetchingTikTok, setIsFetchingTikTok] = (0, import_react.useState)(false);
	const lastFetchedUsernameRef = (0, import_react.useRef)("");
	const [fetchError, setFetchError] = (0, import_react.useState)(null);
	const [avatarPreview, setAvatarPreview] = (0, import_react.useState)(() => {
		return localStorage.getItem("user_avatar") || null;
	});
	const savingProfileRef = (0, import_react.useRef)(false);
	const handleFetchTikTok = async () => {
		const validation = validateTikTokUsername(editForm.username || "");
		if (validation.ok === false) {
			setFetchError(validation.error);
			return;
		}
		const uname = validation.value;
		setFetchError(null);
		setIsFetchingTikTok(true);
		try {
			let scraped;
			for (let attempt = 0; attempt < 3; attempt++) try {
				scraped = await scrapeTikTok({ data: {
					username: uname,
					count: 60
				} });
				break;
			} catch (netErr) {
				if (attempt === 2) throw netErr;
				await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
			}
			if (!scraped) throw new Error("Network problem. Check your connection and try again.");
			if (scraped.error) throw new Error(scraped.error);
			const result = scraped.profile;
			const merged = (prev) => ({
				...prev,
				username: result.username || prev.username,
				displayName: result.displayName || prev.displayName,
				bio: result.bio || prev.bio,
				followers: String(result.followers ?? prev.followers),
				following: String(result.following ?? prev.following),
				verified: typeof result.verified === "boolean" ? result.verified : prev.verified,
				bioLink: (typeof result.bioLink === "string" ? result.bioLink : result.bioLink && typeof result.bioLink.link === "string" ? result.bioLink.link : "") || prev.bioLink,
				region: result.region || prev.region
			});
			setEditForm(merged);
			setProfile((prev) => {
				const next = merged(prev);
				try {
					localStorage.setItem("user_profile", JSON.stringify(next));
				} catch (e) {
					console.warn("Failed to persist profile:", e);
				}
				return next;
			});
			try {
				localStorage.setItem("user_has_story", result.hasStory ? "1" : "0");
			} catch {}
			if (result.avatar) {
				setAvatarPreview(result.avatar);
				try {
					localStorage.setItem("user_avatar", result.avatar);
				} catch (e) {
					console.warn("Failed to persist avatar:", e);
				}
			}
			lastFetchedUsernameRef.current = uname.toLowerCase();
			try {
				const posts = Array.from(new Map(scraped.posts.map((p) => {
					const reel = apiPostToReel(p, uname);
					return [reel.id, reel];
				})).values());
				if (onSetReels) {
					onSetReels(posts);
					setPostCount(posts.length.toString());
				}
			} catch (postErr) {
				console.warn("TikTok posts fetch failed:", postErr);
			}
		} catch (err) {
			console.error("TikTok fetch failed:", err);
			const msg = err?.message?.includes("Failed to fetch") || err?.name === "TypeError" ? "Network problem. Check your connection and try again." : err?.message || "Something went wrong. Please try again.";
			setFetchError(msg);
		} finally {
			setIsFetchingTikTok(false);
		}
	};
	const handleUsernameBlur = () => {
		if (savingProfileRef.current) return;
		const validation = validateTikTokUsername(editForm.username || "");
		if (validation.ok !== true) return;
		if (validation.value.toLowerCase() === lastFetchedUsernameRef.current) return;
		if (isFetchingTikTok) return;
		handleFetchTikTok();
	};
	const handleSaveProfile = () => {
		const updatedProfile = {
			...editForm,
			following: parseInputNumber(editForm.following).toString(),
			followers: parseInputNumber(editForm.followers).toString(),
			likes: editForm.likes && editForm.likes.trim() !== "" ? parseInputNumber(editForm.likes).toString() : void 0
		};
		setProfile(updatedProfile);
		try {
			localStorage.setItem("user_profile", JSON.stringify(updatedProfile));
		} catch (e) {
			console.warn("Failed to persist profile:", e);
		}
		const targetCount = parseInt(postCount) || reels.length;
		if (targetCount !== reels.length && onSetReels) {
			let newReels;
			if (targetCount > reels.length) {
				const toAdd = targetCount - reels.length;
				const additionalReels = Array.from({ length: toAdd }, (_, i) => generateRandomReel(reels.length + i + 1));
				newReels = [...reels, ...additionalReels];
			} else newReels = reels.slice(0, targetCount);
			onSetReels(newReels);
		}
		setEditing(false);
		savingProfileRef.current = false;
	};
	const handleAvatarUpload = async (e) => {
		const file = e.target.files?.[0];
		if (file) {
			const previewUrl = URL.createObjectURL(file);
			setAvatarPreview(previewUrl);
			setIsUploadingAvatar(true);
			try {
				const res = await uploadToCloudinary(file);
				setAvatarPreview(res.secure_url);
				localStorage.setItem("user_avatar", res.secure_url);
			} catch (err) {
				setAvatarPreview(localStorage.getItem("user_avatar"));
				console.error("Avatar upload failed:", err);
				alert("Avatar upload failed. Please try again.");
			} finally {
				URL.revokeObjectURL(previewUrl);
			}
			setIsUploadingAvatar(false);
			e.target.value = "";
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pb-0",
		style: { paddingTop: "calc(env(safe-area-inset-top, 0px) + 4px)" },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-4 h-11 mt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTAddFriendIcon, { className: "w-[28px] h-[28px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountBadge, {
							count: 2,
							className: "-top-[9px] left-[14px]"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-5 text-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTFootprintsIcon, { className: "w-[27px] h-[27px]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTShareArrowIcon, { className: "w-[27px] h-[27px]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": "Video settings",
								title: "Video settings",
								onClick: onOpenBulkSettings,
								className: "h-7 w-7 p-0 [&_svg]:size-7",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TTMenuIcon, {})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center mt-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -top-5 -left-6 z-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-card border border-border rounded-xl px-3 py-1.5 shadow-md",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground text-[12px] font-medium",
									children: profile.statusText
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-1.5 right-5 w-3 h-3 bg-card border-r border-b border-border rotate-45" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-[96px] h-[96px] rounded-full overflow-hidden border-[2px] border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: avatarPreview || "/assets/avatar-eyXByq_0.jpg",
								alt: "Profile",
								className: "w-full h-full object-cover"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute bottom-0 right-0 w-[22px] h-[22px] rounded-full bg-[hsl(var(--tiktok-cyan))] flex items-center justify-center border-2 border-background",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "w-3 h-3 text-white",
								strokeWidth: 3
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col items-center justify-center mt-2 px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-foreground font-black text-[17.5px] tracking-tight",
									children: profile.displayName
								}),
								profile.verified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
									className: "w-[16px] h-[16px] ml-1 text-[hsl(var(--tiktok-cyan))] fill-[hsl(var(--tiktok-cyan))/0.15]",
									strokeWidth: 2.5,
									"aria-label": "Verified"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									className: "w-4 h-4 text-foreground translate-y-[1px]",
									strokeWidth: 3.5
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setEditForm(profile);
								setPostCount(reels.length.toString());
								setEditing(true);
							},
							className: "absolute left-[calc(100%+4px)] bg-secondary text-foreground text-[14px] font-bold px-3 py-1 rounded-full whitespace-nowrap",
							children: "Edit"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground/60 text-[13px] font-bold mt-1",
						children: ["@", profile.username]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-center gap-4 mt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatColumn, {
						value: formatNumber(parseInputNumber(profile.following)),
						label: "Following"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[1px] h-3 bg-border/60" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatColumn, {
						value: formatNumber(parseInputNumber(profile.followers)),
						label: "Followers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[1px] h-3 bg-border/60" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatColumn, {
						value: formatNumber(profile.likes ? parseInputNumber(profile.likes) : computedLikes),
						label: "Likes"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center text-center mt-1.5 px-8 mb-1",
				children: [
					profile.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-foreground text-[14px] whitespace-pre-line font-medium leading-[1.3] mb-2",
						children: profile.bio
					}),
					typeof profile.bioLink === "string" && profile.bioLink && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: /^https?:\/\//i.test(profile.bioLink) ? profile.bioLink : `https://${profile.bioLink}`,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "flex items-center gap-1 text-[14px] font-semibold text-[hsl(210_100%_60%)] mb-2 break-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							className: "w-[14px] h-[14px] shrink-0",
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "2.4",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" })]
						}), profile.bioLink.replace(/^https?:\/\//i, "").replace(/\/$/, "")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "flex items-center gap-1.5",
						onClick: () => setShowAnalytics(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							className: "w-[16px] h-[16px] text-[#fe2c55]",
							viewBox: "0 0 24 24",
							fill: "currentColor",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2C9.243 2 7 4.243 7 7C7 9.757 9.243 12 12 12C14.757 12 17 9.757 17 7C17 4.243 14.757 2 12 2Z" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.968 12.956C14.782 12.348 13.434 12 12 12C7.038 12 3 16.037 3 21H14.12C14.65 19.34 15.82 18.06 17.65 17.6L15.968 12.956Z" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M22 13l-1.5 2.5L18 16l2.5 1.5L21 21l1.5-2.5L25 17l-2.5-1.5z",
									fill: "#fe2c55"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[14px] font-semibold text-foreground",
							children: "TikTok Studio"
						})]
					})
				]
			}),
			showAnalytics && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TikTokStudioPanel, { onClose: () => setShowAnalytics(false) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex mt-1.5 border-b border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
						active: activeTab === "grid",
						onClick: () => onTabChange("grid"),
						icon: Grid3x3
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
						active: activeTab === "locked",
						onClick: () => onTabChange("locked"),
						icon: Lock
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
						active: activeTab === "reposts",
						onClick: () => onTabChange("reposts"),
						icon: Repeat2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
						active: activeTab === "saved",
						onClick: () => onTabChange("saved"),
						icon: Bookmark
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
						active: activeTab === "liked",
						onClick: () => onTabChange("liked"),
						icon: Heart
					})
				]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[70] bg-background/80 backdrop-blur-sm flex items-end justify-center",
				onClick: () => setEditing(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-lg bg-card rounded-t-2xl max-h-[85vh] overflow-y-auto",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card z-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-foreground font-bold text-lg",
							children: "Edit Profile"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onPointerDown: () => {
								savingProfileRef.current = true;
							},
							onClick: handleSaveProfile,
							className: "bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold",
							children: "Save"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "w-[80px] h-[80px] rounded-full overflow-hidden border-2 border-border mb-2 relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: avatarPreview || "/assets/avatar-eyXByq_0.jpg",
										alt: "Profile",
										className: "w-full h-full object-cover"
									}), isUploadingAvatar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 bg-black/60 flex items-center justify-center",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: `text-primary text-[13px] font-semibold cursor-pointer ${isUploadingAvatar ? "opacity-50 pointer-events-none" : ""}`,
									children: [isUploadingAvatar ? "Uploading..." : "Change photo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleAvatarUpload,
										className: "hidden"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-muted-foreground font-medium mb-1 block",
								children: "Display Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: editForm.displayName,
								onChange: (e) => setEditForm({
									...editForm,
									displayName: e.target.value
								}),
								className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none"
							})] }),
							(() => {
								const liveValidation = validateTikTokUsername(editForm.username || "");
								const isValid = liveValidation.ok === true;
								const liveError = !isValid && (editForm.username || "").trim().length > 0 ? liveValidation.error : null;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "text-xs text-muted-foreground font-medium mb-1 block",
										children: "Username"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: editForm.username,
											onChange: (e) => setEditForm({
												...editForm,
												username: e.target.value
											}),
											onBlur: handleUsernameBlur,
											maxLength: 25,
											autoComplete: "off",
											autoCapitalize: "none",
											spellCheck: false,
											placeholder: "username (without @)",
											"aria-invalid": !isValid,
											className: `flex-1 bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border focus:outline-none ${liveError ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"}`
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleFetchTikTok,
											disabled: isFetchingTikTok || !isValid,
											className: "bg-primary text-primary-foreground text-xs font-semibold px-3 rounded-lg disabled:opacity-50",
											children: isFetchingTikTok ? "..." : "Fetch"
										})]
									}),
									liveError && !fetchError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-destructive mt-1",
										children: liveError
									}),
									fetchError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1.5 flex items-start justify-between gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-2.5 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-destructive leading-snug flex-1",
											children: fetchError
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleFetchTikTok,
											disabled: isFetchingTikTok || !isValid,
											className: "text-[11px] font-semibold text-destructive underline underline-offset-2 disabled:opacity-50 shrink-0",
											children: isFetchingTikTok ? "Retrying..." : "Retry"
										})]
									})
								] });
							})(),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-muted-foreground font-medium mb-1 block",
								children: "Status (On your mind...)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: editForm.statusText,
								onChange: (e) => setEditForm({
									...editForm,
									statusText: e.target.value
								}),
								className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-muted-foreground font-medium mb-1 block",
								children: "Bio"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: editForm.bio,
								onChange: (e) => setEditForm({
									...editForm,
									bio: e.target.value
								}),
								rows: 3,
								className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none resize-none"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-primary font-semibold uppercase tracking-wider",
										children: "Appearance"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggleRow, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-primary font-semibold uppercase tracking-wider",
										children: "Stats"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs text-muted-foreground font-medium mb-1 block",
									children: "Following"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editForm.following,
									onChange: (e) => setEditForm({
										...editForm,
										following: e.target.value
									}),
									className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs text-muted-foreground font-medium mb-1 block",
									children: "Followers"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editForm.followers,
									onChange: (e) => setEditForm({
										...editForm,
										followers: e.target.value
									}),
									className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none"
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs text-muted-foreground font-medium mb-1 block",
									children: "Likes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: editForm.likes ?? "",
									onChange: (e) => setEditForm({
										...editForm,
										likes: e.target.value
									}),
									placeholder: formatNumber(computedLikes),
									className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground mt-1",
									children: "Empty छोड़ने पर सभी videos के likes का total दिखेगा."
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-primary font-semibold uppercase tracking-wider",
										children: "Posts"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "text-xs text-muted-foreground font-medium mb-1 block",
									children: "Total Posts"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									value: postCount,
									onChange: (e) => setPostCount(e.target.value),
									min: 0,
									max: 200,
									className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-muted-foreground mt-1",
									children: [
										"Current: ",
										reels.length,
										" posts. Change number to auto-generate or remove posts."
									]
								})
							] })
						]
					})]
				})
			})
		]
	});
};
var ThemeToggleRow = () => {
	const [isDark, setIsDark] = (0, import_react.useState)(() => typeof document !== "undefined" ? document.documentElement.classList.contains("dark") : true);
	const toggle = () => {
		const next = !isDark;
		setIsDark(next);
		document.documentElement.classList.toggle("dark", next);
		localStorage.setItem("theme", next ? "dark" : "light");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: toggle,
		className: "w-full flex items-center justify-between bg-secondary border border-border rounded-lg px-3 py-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-foreground font-medium",
				children: isDark ? "Dark mode" : "Light mode"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `relative w-11 h-6 rounded-full transition-colors ${isDark ? "bg-primary" : "bg-muted"}`,
			"aria-hidden": true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${isDark ? "translate-x-5" : "translate-x-0"}` })
		})]
	});
};
var StatColumn = ({ value, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex flex-col items-center justify-center min-w-[70px]",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-foreground font-black text-[17px] leading-tight",
		children: value
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted-foreground/80 text-[13px] font-medium tracking-tight mt-0.5",
		children: label
	})]
});
var TabBtn = ({ active, onClick, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
	onClick,
	className: "flex-1 py-2.5 flex flex-col items-center gap-1.5 transition-colors relative",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `w-[26px] h-[26px] ${active ? "text-foreground" : "text-muted-foreground"}` }), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 w-12 h-[2px] bg-foreground" })]
});
var THRESHOLD = 70;
function PullToRefresh({ children, className, style }) {
	const ref = (0, import_react.useRef)(null);
	const startY = (0, import_react.useRef)(null);
	const [pull, setPull] = (0, import_react.useState)(0);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const onStart = (e) => {
		if (refreshing || (ref.current?.scrollTop ?? 0) > 0) return;
		startY.current = e.touches[0].clientY;
	};
	const onMove = (e) => {
		if (startY.current === null) return;
		const d = e.touches[0].clientY - startY.current;
		if (d <= 0) {
			setPull(0);
			return;
		}
		setPull(Math.min(110, d * .5));
	};
	const onEnd = () => {
		if (startY.current === null) return;
		startY.current = null;
		if (pull >= THRESHOLD) {
			setRefreshing(true);
			setPull(60);
			setTimeout(() => {
				setRefreshing(false);
				setPull(0);
			}, 1200);
		} else setPull(0);
	};
	const shown = refreshing || pull > 4;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className,
		style,
		onTouchStart: onStart,
		onTouchMove: onMove,
		onTouchEnd: onEnd,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center justify-center overflow-hidden",
			style: {
				height: pull,
				transition: startY.current === null ? "height 0.25s ease" : "none"
			},
			children: shown && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `relative w-8 h-4 ${refreshing ? "ptr-spin" : ""}`,
				style: !refreshing ? { transform: `rotate(${pull * 3}deg)` } : void 0,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ptr-dot ptr-red" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ptr-dot ptr-cyan" })]
			})
		}), children]
	});
}
var VideoGrid = ({ reels, onReelClick }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-3 gap-[1px]",
		children: reels.map((reel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoThumbnail, {
			reel,
			onReelClick
		}, reel.id))
	});
};
var VideoThumbnail = (0, import_react.memo)(({ reel, onReelClick }) => {
	const [thumbnailFailed, setThumbnailFailed] = (0, import_react.useState)(false);
	const [visible, setVisible] = (0, import_react.useState)(false);
	const tileRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setThumbnailFailed(false);
	}, [reel.thumbnail]);
	(0, import_react.useEffect)(() => {
		const tile = tileRef.current;
		if (!tile) return;
		const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { rootMargin: "100px" });
		observer.observe(tile);
		return () => observer.disconnect();
	}, []);
	const handleClick = (0, import_react.useCallback)(() => {
		onReelClick(reel);
	}, [onReelClick, reel]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: tileRef,
		className: `relative aspect-[3/4] overflow-hidden cursor-pointer select-none `,
		onClick: handleClick,
		onContextMenu: (e) => e.preventDefault(),
		children: [!thumbnailFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: playableVideoUrl(reel.thumbnail),
			alt: reel.title,
			loading: "lazy",
			decoding: "async",
			onError: () => setThumbnailFailed(true),
			className: "w-full h-full object-cover"
		}) : reel.videoUrl && visible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			src: playableVideoUrl(reel.videoUrl),
			muted: true,
			playsInline: true,
			preload: "metadata",
			onLoadedMetadata: (event) => {
				event.currentTarget.currentTime = Math.min(.1, event.currentTarget.duration / 2 || 0);
			},
			className: "w-full h-full object-cover"
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute bottom-1.5 left-1.5 flex items-center gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
				className: "w-3 h-3 text-white",
				fill: "currentColor"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-white text-[11px] font-semibold drop-shadow-md",
				children: formatViewsDisplay(reel.insights.views)
			})]
		})]
	});
});
VideoThumbnail.displayName = "VideoThumbnail";
var VideoGrid_default = (0, import_react.memo)(VideoGrid);
var BottomNav = ({ activeTab, onTabChange }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border pl-safe pr-safe pt-1.5",
		style: { paddingBottom: "max(env(safe-area-inset-bottom, 0px), 8px)" },
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-lg mx-auto flex items-center justify-around h-14",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
					icon: TTHomeIcon,
					label: "Home",
					active: activeTab === "home",
					onClick: () => onTabChange("home")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
					icon: TTFriendsIcon,
					label: "Friends",
					active: activeTab === "friends",
					onClick: () => onTabChange("friends")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => onTabChange("create"),
					onContextMenu: (e) => e.preventDefault(),
					"aria-label": "Create",
					className: "relative flex items-center justify-center select-none min-w-[56px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						style: {
							width: 50,
							height: 34
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-[11px] bg-[hsl(var(--tiktok-cyan))] -translate-x-[3.5px]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-[11px] bg-[hsl(var(--tiktok-red))] translate-x-[3.5px]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 rounded-[10px] bg-foreground flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "w-[22px] h-[22px] text-background",
									strokeWidth: 3
								})
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
					icon: TTInboxIcon,
					label: "Inbox",
					active: activeTab === "inbox",
					onClick: () => onTabChange("inbox"),
					badge: 3
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavItem, {
					icon: TTProfileIcon,
					label: "Profile",
					active: activeTab === "profile",
					onClick: () => onTabChange("profile")
				})
			]
		})
	});
};
var NavItem = ({ icon: Icon, label, active, onClick, badge }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
	onClick,
	className: "flex flex-col items-center gap-[3px] min-w-[56px] text-foreground",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "w-[28px] h-[28px]",
			fill: active ? "currentColor" : "none"
		}), !!badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountBadge, {
			count: badge,
			className: "-top-[7px] -right-[11px]"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `text-[11.5px] leading-none ${active ? "font-bold" : "font-semibold"}`,
		children: label
	})]
});
var VideoDetail = (0, import_react.lazy)(() => import("./VideoDetail-Bqo6xiyg.mjs"));
var EditModal = (0, import_react.lazy)(() => import("./EditModal-imQZeULV.mjs"));
var InsightsPanel = (0, import_react.lazy)(() => import("./InsightsPanel-D-2yMCpE.mjs"));
var HomeFeed = (0, import_react.lazy)(() => import("./HomeFeed-B-tPYPSV.mjs"));
var InboxPage = (0, import_react.lazy)(() => import("./InboxPage-CZc8L2za.mjs"));
var BulkInsightsPanel = (0, import_react.lazy)(() => import("./BulkInsightsPanel-DMWZOzB0.mjs"));
var persistReels = (reels) => {
	try {
		localStorage.setItem("user_reels", JSON.stringify(reels));
	} catch (e) {
		console.warn("Failed to persist reels:", e);
	}
};
var cloneReel = (reel) => ({
	...reel,
	tags: [...reel.tags],
	insights: {
		...reel.insights,
		...reelViewerTypes(reel.id, reel.insights),
		trafficSources: { ...reel.insights.trafficSources },
		searchQueries: reel.insights.searchQueries?.map((item) => ({ ...item })),
		audienceRegions: reel.insights.audienceRegions.map((item) => ({ ...item })),
		viewsByDay: reel.insights.viewsByDay.map((item) => ({ ...item })),
		genderSplit: { ...reel.insights.genderSplit },
		ageGroups: reel.insights.ageGroups.map((item) => ({ ...item }))
	}
});
var uniqueReelsById = (reels) => Array.from(new Map(reels.map((reel) => [reel.id, reel])).values());
var Index = () => {
	const [reels, setReels] = (0, import_react.useState)(() => {
		const padRegions = (rs) => {
			return rs.map((raw, index) => {
				const r = normalizeReelData(raw, index);
				const regions = refreshLegacyAudienceRegions(r.id, r.insights.views, r.insights.audienceRegions);
				return {
					...r,
					insights: {
						...r.insights,
						audienceRegions: regions,
						viewsByDay: refreshLegacyViewsByDay(r.id, r.insights.views, r.insights.viewsByDay),
						ageGroups: refreshLegacyAgeGroups(r.id, r.insights.ageGroups)
					}
				};
			});
		};
		if (typeof window === "undefined") return generateMockReels();
		try {
			const saved = localStorage.getItem("user_reels");
			return uniqueReelsById(padRegions(saved ? JSON.parse(saved) : generateMockReels()));
		} catch {
			return generateMockReels();
		}
	});
	const [selectedReel, setSelectedReel] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem("user_reels");
			if (!saved) return;
			const updated = JSON.parse(saved).map((reel) => ({
				...reel,
				insights: {
					...reel.insights,
					...reelViewerTypes(reel.id, reel.insights)
				}
			}));
			if (JSON.stringify(updated) !== saved) persistReels(updated);
		} catch {}
	}, []);
	const [editingReel, setEditingReel] = (0, import_react.useState)(null);
	const [insightsReel, setInsightsReel] = (0, import_react.useState)(null);
	const [showBulkSettings, setShowBulkSettings] = (0, import_react.useState)(false);
	const [profileTab, setProfileTab] = (0, import_react.useState)("grid");
	const [navTab, setNavTab] = (0, import_react.useState)(() => typeof window === "undefined" ? "profile" : localStorage.getItem("last_nav_tab") || "profile");
	const navHistory = (0, import_react.useRef)([typeof window === "undefined" ? "profile" : localStorage.getItem("last_nav_tab") || "profile"]);
	const reelsById = (0, import_react.useMemo)(() => {
		const m = /* @__PURE__ */ new Map();
		for (const r of reels) m.set(r.id, r);
		return m;
	}, [reels]);
	const handleNavTab = (0, import_react.useCallback)((tab) => {
		if (tab === navTab) return;
		navHistory.current.push(tab);
		localStorage.setItem("last_nav_tab", tab);
		window.history.pushState({ tab }, "", "");
		setNavTab(tab);
	}, [navTab]);
	(0, import_react.useEffect)(() => {
		const savedTheme = localStorage.getItem("theme") || "dark";
		document.documentElement.classList.toggle("dark", savedTheme === "dark");
		if (!localStorage.getItem("theme")) localStorage.setItem("theme", "dark");
		if (!window.history.state || !window.history.state.tab) window.history.replaceState({ tab: navTab }, "", "");
	}, []);
	const overlayRefs = (0, import_react.useRef)({
		insightsReel,
		editingReel,
		selectedReel
	});
	overlayRefs.current = {
		insightsReel,
		editingReel,
		selectedReel
	};
	(0, import_react.useEffect)(() => {
		const handlePopState = () => {
			const { insightsReel, editingReel, selectedReel } = overlayRefs.current;
			if (insightsReel) {
				setInsightsReel(null);
				window.history.pushState({}, "", "");
				return;
			}
			if (editingReel) {
				setEditingReel(null);
				window.history.pushState({}, "", "");
				return;
			}
			if (selectedReel) {
				setSelectedReel(null);
				window.history.pushState({}, "", "");
				return;
			}
			if (navHistory.current.length > 1) {
				navHistory.current.pop();
				const prevTab = navHistory.current[navHistory.current.length - 1];
				setNavTab(prevTab);
				window.history.pushState({ tab: prevTab }, "", "");
			} else window.history.back();
		};
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, []);
	const saveReels = (0, import_react.useCallback)((newReels) => {
		const uniqueReels = uniqueReelsById(applyBulkInsights(newReels, loadBulkSettings()));
		setReels(uniqueReels);
		persistReels(uniqueReels);
	}, []);
	const latestReels = (0, import_react.useRef)(reels);
	latestReels.current = reels;
	const bulkPushPending = (0, import_react.useRef)(false);
	const handleBulkPush = (0, import_react.useCallback)(async (settings) => {
		if (bulkPushPending.current) throw new Error("An update is already running.");
		bulkPushPending.current = true;
		const source = latestReels.current;
		try {
			const updated = await applyBulkInsightsBatched(source, {
				...settings,
				enabled: true
			});
			if (latestReels.current !== source) throw new Error("Videos changed during the update. Push again.");
			persistBulkResult(localStorage, updated, settings);
			setReels(updated);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Settings could not be saved. Please retry.");
			throw error;
		} finally {
			bulkPushPending.current = false;
		}
	}, []);
	const handleReelClick = (0, import_react.useCallback)((reel) => {
		setSelectedReel(cloneReel(reel));
		window.history.pushState({ overlay: "detail" }, "", "");
	}, []);
	const handleSave = (0, import_react.useCallback)((updated) => {
		const safeUpdated = cloneReel(updated);
		setReels((prev) => {
			const next = prev.map((r) => r.id === safeUpdated.id ? safeUpdated : r);
			persistReels(next);
			return next;
		});
		setEditingReel(null);
		setSelectedReel((prev) => prev?.id === safeUpdated.id ? cloneReel(safeUpdated) : prev);
		setInsightsReel((prev) => prev?.id === safeUpdated.id ? cloneReel(safeUpdated) : prev);
	}, []);
	const handleAddReel = (0, import_react.useCallback)(() => {
		const newReel = {
			id: Date.now().toString(),
			title: "New Reel",
			description: "",
			tags: [],
			thumbnail: "",
			duration: "0:00",
			createdAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
			music: "original sound",
			username: "@priya_creates",
			insights: {
				views: 0,
				likes: 0,
				comments: 0,
				shares: 0,
				saves: 0,
				avgWatchTime: 0,
				totalPlayTime: 0,
				reachedAudience: 0,
				profileVisits: 0,
				followsFromPost: 0,
				watchedFull: 0,
				trafficSources: {
					forYouPage: 0,
					following: 0,
					profile: 0,
					search: 0,
					sounds: 0,
					hashtags: 0
				},
				audienceRegions: [],
				viewsByDay: [],
				genderSplit: {
					male: 0,
					female: 0,
					other: 0
				},
				ageGroups: []
			}
		};
		setEditingReel(newReel);
		window.history.pushState({ overlay: "edit" }, "", "");
	}, []);
	const handleSaveNew = (0, import_react.useCallback)((updated) => {
		const safeUpdated = cloneReel(updated);
		setReels((prev) => {
			const next = prev.some((r) => r.id === safeUpdated.id) ? prev.map((r) => r.id === safeUpdated.id ? safeUpdated : r) : [...prev, safeUpdated];
			persistReels(next);
			return next;
		});
		setEditingReel(null);
		setSelectedReel((prev) => prev?.id === safeUpdated.id ? cloneReel(safeUpdated) : prev);
		setInsightsReel((prev) => prev?.id === safeUpdated.id ? cloneReel(safeUpdated) : prev);
	}, []);
	const handleInsights = (0, import_react.useCallback)((activeReel) => {
		if (activeReel) {
			const latest = reelsById.get(activeReel.id) || activeReel;
			setInsightsReel(latest);
			window.history.pushState({ overlay: "insights" }, "", "");
		}
	}, [reelsById]);
	const currentSelectedReel = (0, import_react.useMemo)(() => selectedReel ? reelsById.get(selectedReel.id) || selectedReel : null, [selectedReel, reelsById]);
	const currentInsightsReel = (0, import_react.useMemo)(() => insightsReel ? reelsById.get(insightsReel.id) || insightsReel : null, [insightsReel, reelsById]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-0 h-full flex-col max-w-lg mx-auto relative bg-background",
		children: [
			(navTab === "home" || navTab === "friends") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeFeed, {
					reels,
					onSave: handleSave
				})
			}),
			navTab === "inbox" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InboxPage, {})
			}),
			navTab === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PullToRefresh, {
				className: "flex-1 min-h-0 overflow-y-scroll scrollbar-hide",
				style: {
					paddingBottom: "calc(3.5rem + 8px + max(env(safe-area-inset-bottom, 0px), 8px))",
					WebkitOverflowScrolling: "touch",
					touchAction: "pan-y"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileHeader, {
					reels,
					activeTab: profileTab,
					onTabChange: setProfileTab,
					onSetReels: saveReels,
					onOpenBulkSettings: () => setShowBulkSettings(true)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoGrid_default, {
						reels,
						onReelClick: handleReelClick,
						onAddReel: handleAddReel
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {
				activeTab: navTab,
				onTabChange: handleNavTab
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
				fallback: null,
				children: [
					showBulkSettings && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BulkInsightsPanel, {
						reels,
						onClose: () => setShowBulkSettings(false),
						onPush: handleBulkPush
					}),
					currentSelectedReel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoDetail, {
						reel: currentSelectedReel,
						reels,
						onBack: () => setSelectedReel(null),
						onInsights: handleInsights,
						onSave: handleSave,
						suspended: !!currentInsightsReel || !!editingReel
					}, `detail:${currentSelectedReel.id}`),
					editingReel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditModal, {
						reel: reelsById.get(editingReel.id) || editingReel,
						onSave: handleSaveNew,
						onClose: () => setEditingReel(null)
					}),
					currentInsightsReel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InsightsPanel, {
						reel: currentInsightsReel,
						onClose: () => setInsightsReel(null),
						onSave: handleSave
					}, `insights:${currentInsightsReel.id}`)
				]
			})
		]
	});
};
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Index, {}) });
}
//#endregion
export { HomePage as component };
