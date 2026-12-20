//#region node_modules/.nitro/vite/services/ssr/assets/zyla-public-media-BAQBhU3B.js
function mp4Duration(buf) {
	const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
	for (let i = 4; i + 24 < b.length; i++) if (b[i] === 109 && b[i + 1] === 118 && b[i + 2] === 104 && b[i + 3] === 100) {
		const dv = new DataView(b.buffer, b.byteOffset + i + 4);
		const v1 = dv.getUint8(0) === 1;
		if (v1 && i + 36 > b.length) return 0;
		const scale = v1 ? dv.getUint32(20) : dv.getUint32(12);
		const dur = v1 ? Number(dv.getBigUint64(24)) : dv.getUint32(16);
		return scale ? Math.round(dur / scale) : 0;
	}
	return 0;
}
async function probeOne(url, fetcher, timeout) {
	for (const range of ["bytes=0-262143", "bytes=-262144"]) try {
		const r = await fetcher(url, {
			headers: {
				Range: range,
				"User-Agent": "Mozilla/5.0",
				Referer: "https://www.tiktok.com/"
			},
			signal: AbortSignal.timeout(timeout)
		});
		if (!r.ok) {
			await r.body?.cancel?.();
			continue;
		}
		const d = mp4Duration(new Uint8Array(await r.arrayBuffer()));
		if (d > 0) return d;
	} catch (e) {
		console.error("duration probe failed", e?.message);
	}
	return 0;
}
async function probeDuration(urls, fetcher, attempts = 3) {
	const list = [...new Set((Array.isArray(urls) ? urls : [urls]).filter((u) => /^https?:/.test(u || "")))];
	for (let a = 0; a < attempts; a++) {
		const d = await Promise.any(list.map((url) => probeOne(url, fetcher, 5e3 + a * 5e3).then((x) => x > 0 ? x : Promise.reject()))).catch(() => 0);
		if (d > 0) return d;
	}
	return 0;
}
async function mapLimit(items, limit, fn) {
	const out = new Array(items.length);
	let next = 0;
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
		while (next < items.length) {
			const i = next++;
			out[i] = await fn(items[i], i);
		}
	}));
	return out;
}
function videoUrls(v) {
	const vid = v?.video || {};
	return [
		vid.hdPlayUrlList,
		vid.playUrlList,
		vid.playAddrList,
		vid.downloadUrlList,
		vid.downloadAddrList
	].flatMap((x) => Array.isArray(x) ? x : x ? [x] : []);
}
async function scrapePublicMedia(username, count, deps) {
	const { key, fetcher = fetch, playableVideoUrl, firstUrl, formatDuration, getPostedDate, extractTags } = deps;
	if (!key) throw new Error("no-key");
	const base = "https://zylalabs.com/api/12389/tiktok-public-media-api";
	const headers = { Authorization: `Bearer ${key}` };
	async function read(path, query) {
		const r = await fetcher(`${base}/${path}?${new URLSearchParams(query)}`, {
			headers,
			signal: AbortSignal.timeout(2e4)
		});
		if (!r.ok) {
			await r.text();
			console.error(`Zyla Public Media request failed [${r.status}]`);
			throw new Error(`zyla-${r.status}`);
		}
		return r.json();
	}
	const user = (await read("23413/get-user-detail", { username }))?.data;
	if (!user?.uniqueId || !user?.secUid) throw new Error("user-not-found");
	const videos = [];
	const seen = /* @__PURE__ */ new Set();
	let cursor = {};
	for (let page = 0; page < 10 && videos.length < count; page++) {
		const result = await read("23414/get-video-list", {
			secUid: user.secUid,
			...cursor
		});
		const list = result?.data?.awemeList;
		if (!Array.isArray(list)) throw new Error("invalid-videos-response");
		const before = videos.length;
		for (const v of list) {
			if (!v?.id || seen.has(v.id) || !firstUrl(v.video?.hdPlayUrlList)) continue;
			seen.add(v.id);
			videos.push(v);
			if (videos.length >= count) break;
		}
		const p = result.data.pagination;
		if (!p?.hasMore || videos.length === before) break;
		const next = {
			minCursor: String(p.minCursor ?? 0),
			maxCursor: String(p.maxCursor ?? 0)
		};
		if (JSON.stringify(next) === JSON.stringify(cursor)) break;
		cursor = next;
	}
	const totalVideos = Number(user.statistics?.videoCount);
	if (!videos.length && totalVideos !== 0) throw new Error("no-videos");
	const durations = await mapLimit(videos, 10, (v) => {
		const d = Number(v.video?.duration);
		return d > 0 ? Math.round(d > 1e3 ? d / 1e3 : d) : probeDuration(videoUrls(v), fetcher);
	});
	return {
		profile: {
			username: user.uniqueId,
			displayName: user.nickname || "",
			bio: user.signature || "",
			followers: user.statistics?.followerCount ?? 0,
			following: user.statistics?.followingCount ?? 0,
			verified: !!user.isVerified,
			bioLink: user.bioLink || "",
			region: user.region || "",
			avatar: playableVideoUrl(firstUrl(user.hdAvatarUrlList)),
			hasStory: false
		},
		posts: videos.map((v, i) => ({
			id: String(v.id),
			title: v.description || "",
			description: v.description || "",
			thumbnail: playableVideoUrl(firstUrl(v.video?.coverUrlList)),
			videoUrl: playableVideoUrl(firstUrl(v.video?.hdPlayUrlList)),
			duration: formatDuration(durations[i]),
			createdAt: getPostedDate(v.id, v.createdAt),
			music: v.music?.title || "original sound",
			musicCover: playableVideoUrl(firstUrl(v.music?.coverUrlList)),
			tags: extractTags(v.description || ""),
			stats: {
				views: v.statistics?.playCount ?? 0,
				likes: v.statistics?.diggCount ?? 0,
				comments: v.statistics?.commentCount ?? 0,
				shares: v.statistics?.shareCount ?? 0,
				saves: v.statistics?.collectCount ?? 0,
				downloads: 0
			}
		})),
		error: null,
		totalVideos: Number.isFinite(totalVideos) ? totalVideos : void 0
	};
}
//#endregion
export { scrapePublicMedia };
