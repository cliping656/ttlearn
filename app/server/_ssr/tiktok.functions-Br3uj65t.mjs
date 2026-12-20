import { n as playableVideoUrl } from "./videoUrls-DuDGlYIc.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
import { t as scrapeInputSchema } from "./cloneLimits-Bfw8shfW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tiktok.functions-Br3uj65t.js
var APIFY_URL = "https://api.apify.com/v2";
var ACTOR_ID = "clockworks~tiktok-scraper";
var RAPID_HOST = "tiktok-scraper7.p.rapidapi.com";
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var emptyProfile = (username) => ({
	username,
	displayName: "",
	bio: "",
	followers: 0,
	following: 0,
	verified: false,
	bioLink: "",
	region: "",
	avatar: "",
	hasStory: false
});
var formatDuration = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
var formatPostedDate = (timestampMs) => {
	const parts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Kolkata",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(new Date(timestampMs));
	const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
	return `${values.year}-${values.month}-${values.day}`;
};
var getPostedDate = (videoId, scraperTimestamp) => {
	try {
		const seconds = Number(BigInt(String(videoId)) >> 32n);
		const earliestTikTokMs = Date.UTC(2016, 0, 1);
		const latestReasonableMs = Date.now() + 864e5;
		const timestampMs = seconds * 1e3;
		if (timestampMs >= earliestTikTokMs && timestampMs <= latestReasonableMs) return formatPostedDate(timestampMs);
	} catch {}
	const numeric = Number(scraperTimestamp);
	const parsedMs = Number.isFinite(numeric) ? numeric * (numeric < 1e10 ? 1e3 : 1) : Date.parse(String(scraperTimestamp || ""));
	return Number.isFinite(parsedMs) ? formatPostedDate(parsedMs) : formatPostedDate(Date.now());
};
var extractTags = (text) => (text.match(/#[\w\u00C0-\u024F]+/g) || []).map((t) => t.slice(1));
var firstUrl = (value) => {
	if (typeof value === "string") return value;
	if (Array.isArray(value)) return value.find((item) => typeof item === "string") || "";
	return "";
};
var cleanUsername = (value) => {
	const trimmed = value.trim();
	const profileMatch = trimmed.match(/(?:https?:\/\/)?(?:www\.)?tiktok\.com\/@([^/?#]+)/i);
	return decodeURIComponent(profileMatch?.[1] || trimmed).replace(/^@+/, "").replace(/\/+$/, "").trim();
};
var scrapeViaZyla = async (username, count) => {
	const { scrapePublicMedia } = await import("./zyla-public-media-BAQBhU3B.mjs");
	return scrapePublicMedia(username, count, {
		key: process.env.ZYLA_API_KEY?.split(/[\n,]/).map((item) => item.trim()).find(Boolean),
		playableVideoUrl,
		firstUrl,
		formatDuration,
		getPostedDate,
		extractTags
	});
};
var rapidVideoList = (d) => Array.isArray(d?.data) ? d.data : d?.data?.videos || d?.data?.aweme_list || d?.videos || d?.aweme_list || [];
var mapRapidVideos = (videos) => videos.map((v) => ({
	...v,
	aweme_id: v?.video_id || v?.aweme_id || v?.id,
	resolvedPlay: firstUrl(v?.play) || firstUrl(v?.wmplay) || firstUrl(v?.video?.play_addr?.url_list) || firstUrl(v?.video?.download_addr?.url_list)
})).filter((v) => v?.aweme_id && v?.resolvedPlay).map((v) => ({
	id: String(v.aweme_id),
	title: v.title || "",
	description: v.title || "",
	thumbnail: playableVideoUrl(firstUrl(v.cover) || firstUrl(v.origin_cover) || firstUrl(v?.video?.cover?.url_list)),
	videoUrl: playableVideoUrl(v.resolvedPlay),
	duration: formatDuration(v.duration ?? v?.video?.duration ?? 0),
	createdAt: getPostedDate(v.aweme_id, v.create_time),
	music: v.music_info?.title || v.music?.title || "original sound",
	musicCover: playableVideoUrl(firstUrl(v.music_info?.cover) || firstUrl(v?.music?.cover_large?.url_list) || firstUrl(v?.music?.cover_medium?.url_list)),
	tags: extractTags(v.title || ""),
	stats: {
		views: v.play_count || 0,
		likes: v.digg_count || 0,
		comments: v.comment_count || 0,
		shares: v.share_count || 0,
		saves: v.collect_count || 0,
		downloads: v.download_count || 0
	}
}));
var fetchRapidPosts = async (username, count, headers, timeoutMs) => {
	const out = [];
	const seen = /* @__PURE__ */ new Set();
	let cursor = "0";
	for (let page = 0; page < 5 && out.length < count; page++) {
		const r = await fetch(`https://${RAPID_HOST}/user/posts?unique_id=${encodeURIComponent(username)}&count=${count}&cursor=${cursor}`, {
			headers,
			signal: AbortSignal.timeout(timeoutMs)
		});
		if (!r.ok) {
			if (page === 0) throw new Error(`posts-${r.status}`);
			break;
		}
		const d = await r.json();
		for (const p of mapRapidVideos(rapidVideoList(d))) if (!seen.has(p.id)) {
			seen.add(p.id);
			out.push(p);
		}
		const next = d?.data?.cursor;
		if (!d?.data?.hasMore || !next || String(next) === cursor) break;
		cursor = String(next);
	}
	return out.slice(0, count);
};
var scrapeViaRapid = async (username, count) => {
	const key = process.env.RAPIDAPI_KEY?.split(/[\n,]/).map((item) => item.trim()).find(Boolean);
	if (!key) throw new Error("no-key");
	const headers = {
		"X-RapidAPI-Key": key,
		"X-RapidAPI-Host": RAPID_HOST
	};
	const infoRes = await fetch(`https://${RAPID_HOST}/user/info?unique_id=${encodeURIComponent(username)}`, {
		headers,
		signal: AbortSignal.timeout(8e3)
	});
	if (!infoRes.ok) throw new Error(`info-${infoRes.status}`);
	const info = await infoRes.json();
	const user = info?.data?.user || info?.data?.userInfo?.user || info?.data?.user_info?.user || info?.user;
	const resolvedUsername = user?.uniqueId || user?.unique_id || user?.unique_id_str;
	if (!user || !resolvedUsername) throw new Error("user-not-found");
	const stats = info?.data?.stats || info?.data?.userInfo?.stats || info?.data?.user_info?.stats || info?.stats || {};
	const posts = await fetchRapidPosts(username, count, headers, 1e4);
	if (!posts.length) throw new Error("no-videos");
	return {
		profile: {
			username: resolvedUsername,
			displayName: user.nickname || "",
			bio: user.signature || "",
			followers: stats.followerCount ?? 0,
			following: stats.followingCount ?? 0,
			verified: !!user.verified,
			bioLink: user.bioLink || "",
			region: user.region || "",
			avatar: playableVideoUrl(user.avatarLarger || user.avatarMedium || user.avatarThumb || ""),
			hasStory: Number(user.UserStoryStatus ?? 0) > 0
		},
		posts,
		error: null
	};
};
var enrichViaRapid = async (username, count, res) => {
	const key = process.env.RAPIDAPI_KEY?.split(/[\n,]/).map((item) => item.trim()).find(Boolean);
	if (!key) return res;
	try {
		const rapid = await fetchRapidPosts(username, count, {
			"X-RapidAPI-Key": key,
			"X-RapidAPI-Host": RAPID_HOST
		}, 7e3);
		const byId = new Map(rapid.map((p) => [p.id, p]));
		const merged = res.posts.map((p) => {
			const r = byId.get(String(p.id));
			if (!r) return p;
			return {
				...p,
				thumbnail: r.thumbnail || p.thumbnail,
				music: r.music || p.music,
				musicCover: r.musicCover || p.musicCover
			};
		});
		const have = new Set(merged.map((p) => String(p.id)));
		for (const r of rapid) {
			if (merged.length >= count) break;
			if (!have.has(r.id)) {
				merged.push(r);
				have.add(r.id);
			}
		}
		merged.sort((x, y) => {
			try {
				return BigInt(y.id) > BigInt(x.id) ? 1 : -1;
			} catch {
				return 0;
			}
		});
		return {
			...res,
			posts: merged
		};
	} catch {
		return res;
	}
};
var scrapeViaApify = async (username, count) => {
	const key = process.env.APIFY_API_KEY;
	if (!key) throw new Error("Scraping fallback key is not configured");
	const headers = {
		Authorization: `Bearer ${key}`,
		"Content-Type": "application/json"
	};
	const startRes = await fetch(`${APIFY_URL}/acts/${ACTOR_ID}/runs`, {
		method: "POST",
		headers,
		body: JSON.stringify({
			profiles: [username],
			resultsPerPage: count,
			shouldDownloadVideos: true,
			shouldDownloadCovers: true
		})
	});
	if (!startRes.ok) {
		await startRes.text();
		console.error(`Apify run start failed [${startRes.status}]`);
		return {
			error: startRes.status === 429 ? "Rate limited, try again shortly." : "TikTok is temporarily unavailable. Please retry.",
			profile: emptyProfile(username),
			posts: []
		};
	}
	const runData = (await startRes.json())?.data;
	const runId = runData?.id;
	const datasetId = runData?.defaultDatasetId;
	if (!runId || !datasetId) return {
		error: "Scraper could not be started. Please retry.",
		profile: emptyProfile(username),
		posts: []
	};
	let status = runData.status;
	for (let i = 0; i < 25 && ![
		"SUCCEEDED",
		"FAILED",
		"ABORTED",
		"TIMED-OUT"
	].includes(status); i++) {
		await sleep(3e3);
		const stRes = await fetch(`${APIFY_URL}/actor-runs/${runId}`, {
			headers,
			signal: AbortSignal.timeout(8e3)
		}).catch(() => null);
		if (!stRes?.ok) {
			if (!stRes) continue;
			if (stRes.status >= 400 && stRes.status < 500) break;
			continue;
		}
		status = (await stRes.json())?.data?.status || status;
	}
	if ([
		"FAILED",
		"ABORTED",
		"TIMED-OUT"
	].includes(status)) return {
		error: "Scraping failed. Please retry.",
		profile: emptyProfile(username),
		posts: []
	};
	const itemsRes = await fetch(`${APIFY_URL}/datasets/${datasetId}/items?limit=${count}`, { headers });
	if (!itemsRes.ok) {
		await itemsRes.text();
		console.error(`Apify dataset read failed [${itemsRes.status}]`);
		return {
			error: "TikTok is temporarily unavailable. Please retry.",
			profile: emptyProfile(username),
			posts: []
		};
	}
	const valid = (await itemsRes.json()).filter((i) => i?.authorMeta && i?.id);
	if (!valid.length) return {
		error: "User not found. Double-check the username.",
		profile: emptyProfile(username),
		posts: []
	};
	const a = valid[0].authorMeta;
	return {
		profile: {
			username: a.name || username,
			displayName: a.nickName || "",
			bio: a.signature || "",
			followers: a.fans ?? 0,
			following: a.following ?? 0,
			verified: !!a.verified,
			bioLink: a.bioLink || "",
			region: a.region || "",
			avatar: playableVideoUrl(a.avatar || ""),
			hasStory: Number(a.UserStoryStatus ?? a.userStoryStatus ?? 0) > 0
		},
		posts: valid.map((p) => {
			const d = p.videoMeta?.duration ?? 0;
			const directVideoUrl = p.mediaUrls?.[0] || p.videoMeta?.downloadAddr || p.videoMeta?.playAddr || p.videoUrl || "";
			return {
				id: String(p.id),
				title: p.text || "",
				description: p.text || "",
				thumbnail: playableVideoUrl(p.videoMeta?.coverUrl || p.videoMeta?.originalCoverUrl || ""),
				videoUrl: playableVideoUrl(directVideoUrl),
				duration: `${Math.floor(d / 60)}:${String(d % 60).padStart(2, "0")}`,
				createdAt: getPostedDate(p.id, p.createTimeISO || p.createTime),
				music: p.musicMeta?.musicName || "original sound",
				musicCover: playableVideoUrl(p.musicMeta?.coverLargeUrl || p.musicMeta?.coverMediumUrl || p.musicMeta?.coverThumbUrl || p.musicMeta?.coverUrl || ""),
				tags: (p.hashtags || []).map((h) => h?.name).filter(Boolean),
				stats: {
					views: p.playCount || 0,
					likes: p.diggCount || 0,
					comments: p.commentCount || 0,
					shares: p.shareCount || 0,
					saves: p.collectCount || 0,
					downloads: 0
				}
			};
		}),
		error: null
	};
};
var topUpViaApify = async (username, count, res) => {
	try {
		const extra = await scrapeViaApify(username, count);
		if (extra.error || !extra.posts.length) return res;
		const have = new Set(res.posts.map((p) => String(p.id)));
		const merged = [...res.posts];
		for (const p of extra.posts) {
			if (merged.length >= count) break;
			if (p.videoUrl && !have.has(String(p.id))) {
				merged.push(p);
				have.add(String(p.id));
			}
		}
		merged.sort((x, y) => {
			try {
				return BigInt(y.id) > BigInt(x.id) ? 1 : -1;
			} catch {
				return 0;
			}
		});
		return {
			...res,
			posts: merged.slice(0, count)
		};
	} catch (e) {
		console.error(`Apify top-up failed: ${String(e?.message || e)}`);
		return res;
	}
};
var scrapeTikTok_createServerFn_handler = createServerRpc({
	id: "5fee6d8aa716e433c21da14eb4811681000274ca045429ac151e8e78ac1a0af7",
	name: "scrapeTikTok",
	filename: "src/lib/tiktok.functions.ts"
}, (opts) => scrapeTikTok.__executeServer(opts));
var scrapeTikTok = createServerFn({ method: "POST" }).inputValidator((d) => scrapeInputSchema.parse(d)).handler(scrapeTikTok_createServerFn_handler, async ({ data }) => {
	const username = cleanUsername(data.username);
	if (!username) return {
		error: "Enter a valid TikTok username.",
		profile: emptyProfile(""),
		posts: []
	};
	let primaryFailure = "";
	let zylaFailure = "";
	try {
		const { totalVideos, ...zyla } = await scrapeViaZyla(username, data.count);
		const res = await enrichViaRapid(username, data.count, zyla);
		return res.posts.length < data.count && (totalVideos === void 0 || totalVideos > res.posts.length) ? await topUpViaApify(username, data.count, res) : res;
	} catch (e) {
		zylaFailure = String(e?.message || e);
		primaryFailure = zylaFailure;
		console.error(`Zyla scrape failed, falling back to RapidAPI: ${zylaFailure}`);
	}
	try {
		return await scrapeViaRapid(username, data.count);
	} catch (e) {
		primaryFailure = String(e?.message || e);
		console.error(`RapidAPI scrape failed, falling back to Apify: ${primaryFailure}`);
	}
	const notFound = (f) => f === "user-not-found";
	const userMissing = notFound(zylaFailure) && notFound(primaryFailure);
	try {
		const res = await scrapeViaApify(username, data.count);
		if (res.error && userMissing) return {
			error: "User not found. Double-check the username.",
			profile: emptyProfile(username),
			posts: []
		};
		return res;
	} catch (e) {
		const apifyFailure = String(e?.message || e);
		console.error(`Apify scrape failed: ${apifyFailure}`);
		if (userMissing) return {
			error: "User not found. Double-check the username.",
			profile: emptyProfile(username),
			posts: []
		};
		if (primaryFailure.includes("429") && apifyFailure === "Scraping key is not configured") return {
			error: "TikTok scraping limit reached. Please retry later.",
			profile: emptyProfile(username),
			posts: []
		};
		return {
			error: "TikTok is temporarily unavailable. Please retry.",
			profile: emptyProfile(username),
			posts: []
		};
	}
});
//#endregion
export { scrapeTikTok_createServerFn_handler };
