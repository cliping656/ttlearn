import { r as __toESM } from "../_runtime.mjs";
import { i as parseInputNumber } from "./utils-yBW7KVpQ.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { D as Heart, L as CircleAlert, N as Ellipsis, V as Bookmark, W as ArrowLeft, _ as Play, f as Search, p as Save, t as X, v as Music } from "../_libs/lucide-react.mjs";
import { n as playableVideoUrl } from "./videoUrls-DuDGlYIc.mjs";
import { n as formatViewsDisplay, t as formatNumber } from "./mockData-X9rU4ALW.mjs";
import { t as uploadToCloudinary } from "./cloudinary-Dj6pqrjT.mjs";
import { t as ExpandableCaption } from "./ExpandableCaption-TB7wJzGn.mjs";
import { n as ShareIcon, t as CommentIcon } from "./ShareIcon-D1KJ4HOu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/VideoDetail-Bqo6xiyg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Retain only the active reel and its immediate neighbours as media elements. */
function reelMediaWindow(ids, activeId) {
	const index = ids.indexOf(activeId);
	if (index < 0) return /* @__PURE__ */ new Set();
	return new Set(ids.slice(Math.max(0, index - 1), index + 2));
}
var formatTikTokPostedDate = (value) => {
	const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
	if (!match) return value;
	const postedDay = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
	const todayParts = new Intl.DateTimeFormat("en-CA", {
		timeZone: "Asia/Kolkata",
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(/* @__PURE__ */ new Date());
	const todayValues = Object.fromEntries(todayParts.map((part) => [part.type, part.value]));
	const today = Date.UTC(Number(todayValues.year), Number(todayValues.month) - 1, Number(todayValues.day));
	const daysAgo = Math.floor((today - postedDay) / 864e5);
	if (daysAgo === 0) return "Today";
	if (daysAgo === 1) return "1 day ago";
	if (daysAgo >= 2 && daysAgo <= 7) return `${daysAgo} days ago`;
	return `${match[1]}-${match[2]}-${match[3]}`;
};
var VideoDetail = ({ reel, reels, onBack, onInsights, onSave, suspended }) => {
	const [localReel, setLocalReel] = (0, import_react.useState)(reel);
	const [activeReelId, setActiveReelId] = (0, import_react.useState)(reel.id);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [videoErrors, setVideoErrors] = (0, import_react.useState)({});
	const scrollerRef = (0, import_react.useRef)(null);
	const cardRefs = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const videoRefs = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const activeReelIdRef = (0, import_react.useRef)(reel.id);
	const manuallyPausedRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const mediaIds = (0, import_react.useMemo)(() => reelMediaWindow(reels.map((item) => item.id), activeReelId), [reels, activeReelId]);
	const handleSave = (0, import_react.useCallback)((updated) => {
		setLocalReel(updated);
		onSave?.(updated);
		setEditing(false);
	}, [onSave]);
	const [playingId, setPlayingId] = (0, import_react.useState)(null);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const mutedRef = (0, import_react.useRef)(false);
	const suspendedRef = (0, import_react.useRef)(!!suspended);
	(0, import_react.useEffect)(() => {
		suspendedRef.current = !!suspended;
		if (suspended) for (const v of videoRefs.current.values()) v.pause();
		else if (!manuallyPausedRef.current.has(activeReelIdRef.current)) {
			const v = videoRefs.current.get(activeReelIdRef.current);
			if (v) {
				v.muted = mutedRef.current;
				v.play().catch(() => {});
			}
		}
	}, [suspended]);
	(0, import_react.useEffect)(() => {
		const videos = videoRefs.current;
		return () => {
			for (const v of videos.values()) {
				v.pause();
				v.removeAttribute("src");
				v.load();
			}
		};
	}, []);
	const playReel = (0, import_react.useCallback)((reelId) => {
		const video = videoRefs.current.get(reelId);
		if (!video) return;
		if (suspendedRef.current) {
			video.pause();
			return;
		}
		for (const [id, otherVideo] of videoRefs.current) if (id !== reelId && !otherVideo.paused) otherVideo.pause();
		video.muted = mutedRef.current;
		setVideoErrors((current) => current[reelId] ? {
			...current,
			[reelId]: false
		} : current);
		if (!video.paused) return;
		video.play().catch((error) => {
			if (error instanceof DOMException && error.name === "AbortError") return;
			if (error instanceof DOMException && error.name === "NotAllowedError" && !mutedRef.current) {
				mutedRef.current = true;
				setMuted(true);
				video.muted = true;
				video.play().catch(() => setPlayingId((current) => current === reelId ? null : current));
				return;
			}
			setPlayingId((current) => current === reelId ? null : current);
		});
	}, []);
	(0, import_react.useEffect)(() => {
		if (!manuallyPausedRef.current.has(activeReelId)) playReel(activeReelId);
	}, [activeReelId, playReel]);
	const togglePlay = (0, import_react.useCallback)((reelId) => {
		const video = videoRefs.current.get(reelId);
		if (!video) return;
		if (video.paused) {
			manuallyPausedRef.current.delete(reelId);
			if (video.error) video.load();
			mutedRef.current = false;
			setMuted(false);
			playReel(reelId);
		} else {
			manuallyPausedRef.current.add(reelId);
			video.pause();
		}
	}, [playReel]);
	(0, import_react.useEffect)(() => {
		setLocalReel(reel);
		setActiveReelId(reel.id);
		activeReelIdRef.current = reel.id;
		manuallyPausedRef.current.clear();
		setPlayingId(null);
		setVideoErrors({});
	}, [reel]);
	(0, import_react.useEffect)(() => {
		const scroller = scrollerRef.current;
		if (!scroller) return;
		const prevRestoration = window.history.scrollRestoration;
		window.history.scrollRestoration = "manual";
		const initialCard = cardRefs.current.get(reel.id);
		if (initialCard) {
			const target = initialCard.offsetTop;
			scroller.scrollTop = target;
			requestAnimationFrame(() => {
				scroller.scrollTop = target;
			});
		}
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				const id = entry.target.dataset.reelId;
				if (!id) continue;
				const video = videoRefs.current.get(id);
				if (entry.isIntersecting && entry.intersectionRatio >= .65) {
					const changedReel = activeReelIdRef.current !== id;
					activeReelIdRef.current = id;
					setActiveReelId(id);
					const next = reels.find((item) => item.id === id);
					if (next) setLocalReel(next);
					if (changedReel) manuallyPausedRef.current.delete(id);
					if (!manuallyPausedRef.current.has(id)) playReel(id);
				} else if (video) video.pause();
			}
		}, {
			root: scroller,
			threshold: [.65]
		});
		for (const card of cardRefs.current.values()) observer.observe(card);
		return () => {
			observer.disconnect();
			window.history.scrollRestoration = prevRestoration;
		};
	}, [
		reel.id,
		reels,
		playReel
	]);
	const r = localReel;
	const ins = r.insights;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 min-h-0 overflow-hidden bg-background",
		"data-detail-reel": reel.id,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: scrollerRef,
				className: "absolute inset-0 h-[100dvh] min-h-0 overflow-y-scroll overscroll-y-contain touch-pan-y snap-y snap-mandatory scrollbar-hide",
				style: {
					WebkitOverflowScrolling: "touch",
					scrollbarWidth: "none"
				},
				children: reels.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					ref: (node) => {
						if (node) cardRefs.current.set(item.id, node);
						else cardRefs.current.delete(item.id);
					},
					"data-reel-id": item.id,
					className: "relative h-[100dvh] w-full shrink-0 snap-start select-none cursor-pointer",
					onClick: () => togglePlay(item.id),
					onContextMenu: (e) => e.preventDefault(),
					children: [
						item.videoUrl && mediaIds.has(item.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: (node) => {
								if (node) videoRefs.current.set(item.id, node);
								else {
									const previous = videoRefs.current.get(item.id);
									if (previous && !previous.isConnected) {
										previous.pause();
										previous.removeAttribute("src");
										previous.load();
									}
									videoRefs.current.delete(item.id);
								}
							},
							src: playableVideoUrl(item.videoUrl),
							className: "h-full w-full object-cover",
							autoPlay: item.id === activeReelId,
							loop: true,
							muted,
							playsInline: true,
							preload: item.id === activeReelId ? "auto" : "none",
							poster: item.thumbnail,
							onPlay: () => setPlayingId(item.id),
							onPause: () => setPlayingId((current) => current === item.id ? null : current),
							onLoadedData: () => {
								if (activeReelIdRef.current === item.id && !manuallyPausedRef.current.has(item.id)) playReel(item.id);
							},
							onCanPlay: () => {
								if (activeReelIdRef.current === item.id && !manuallyPausedRef.current.has(item.id)) playReel(item.id);
							},
							onError: () => {
								setVideoErrors((current) => ({
									...current,
									[item.id]: true
								}));
								setPlayingId(null);
							}
						}, `${item.id}:${item.videoUrl}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: item.thumbnail,
							alt: item.title,
							loading: "lazy",
							decoding: "async",
							className: "h-full w-full object-cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pointer-events-none absolute inset-0",
							style: { background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 20%, transparent 50%, rgba(0,0,0,0.85) 100%)" }
						}),
						playingId !== item.id && item.videoUrl && !videoErrors[item.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "ml-1 h-8 w-8 fill-white text-white" })
							})
						}),
						videoErrors[item.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pointer-events-none absolute left-4 right-4 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center gap-2 rounded-lg bg-black/60 px-4 py-3 text-sm font-semibold text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5" }), " Video could not be loaded"]
						})
					]
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-4 pl-safe pr-safe",
				style: { paddingTop: "calc(env(safe-area-inset-top, 0px) + 12px)" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onBack,
					className: "p-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-7 h-7 text-white drop-shadow-lg" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "p-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-6 h-6 text-white drop-shadow-lg" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute right-3 bottom-20 z-10 flex flex-col items-center gap-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: (e) => {
							e.stopPropagation();
							setEditing(true);
						},
						className: "relative mb-0 focus:outline-none",
						"aria-label": "Edit reel",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-full overflow-hidden border-[2px] border-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: localStorage.getItem("user_avatar") || "/assets/avatar-eyXByq_0.jpg",
								alt: "Profile",
								className: "w-full h-full object-cover"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
							className: "w-8 h-8 text-white drop-shadow-lg",
							fill: "white"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white text-[12px] font-semibold mt-1",
							children: formatNumber(ins.likes)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentIcon, {
							className: "w-8 h-8",
							invert: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white text-[12px] font-semibold mt-1",
							children: formatNumber(ins.comments)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
							className: "w-8 h-8 text-white drop-shadow-lg",
							fill: "white"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white text-[12px] font-semibold mt-1",
							children: formatNumber(ins.saves)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "w-8 h-8 text-white drop-shadow-lg" })
					}),
					!r.musicHidden && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-[38px] h-[38px] rounded-full overflow-hidden border-[4px] border-[#282828]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: r.musicCover || "/assets/avatar-eyXByq_0.jpg",
							alt: "",
							className: "w-full h-full object-cover"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute bottom-0 left-0 right-0 z-10 px-4 pb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 mb-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white font-bold text-[15px] drop-shadow-lg",
							children: r.username?.replace("@", "") || "Locus"
						}), r.createdAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-white/70 text-[13px] drop-shadow-lg",
							children: ["· ", formatTikTokPostedDate(r.createdAt)]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandableCaption, {
						text: r.description,
						className: "mb-1 pr-14"
					}),
					!r.musicHidden && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 mb-3 pr-16",
						children: [r.musicCover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: r.musicCover,
							alt: "",
							className: "w-5 h-5 rounded-sm object-cover flex-shrink-0"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-4 h-4 text-white flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white text-[13px] drop-shadow-lg truncate",
							children: r.music
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
									className: "w-3.5 h-3.5 text-white",
									fill: "white"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-white text-[13px] font-medium",
									children: formatViewsDisplay(ins.views)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareIcon, {
									className: "w-3.5 h-3.5",
									variant: "white"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-white text-[13px] font-medium",
									children: formatNumber(ins.shares)
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: (event) => {
									event.stopPropagation();
									onInsights(r);
								},
								className: "flex items-center gap-1.5 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									className: "w-4 h-4 text-white",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										x: "3",
										y: "3",
										width: "18",
										height: "18",
										rx: "2"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M7 12h10M7 8h6M7 16h8" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-white text-[13px] font-semibold",
									children: "More insights"
								})]
							})
						})]
					})
				]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReelEditSheet, {
				reel: localReel,
				onSave: handleSave,
				onClose: () => setEditing(false)
			})
		]
	});
};
var ReelEditSheet = ({ reel, onSave, onClose }) => {
	const [title, setTitle] = (0, import_react.useState)(reel.title);
	const [description, setDescription] = (0, import_react.useState)(reel.description);
	const [tags, setTags] = (0, import_react.useState)(reel.tags.join(", "));
	const [music, setMusic] = (0, import_react.useState)(reel.music);
	const [musicCover, setMusicCover] = (0, import_react.useState)(reel.musicCover || "");
	const [musicHidden, setMusicHidden] = (0, import_react.useState)(!!reel.musicHidden);
	const [username, setUsername] = (0, import_react.useState)(reel.username);
	const [thumbnail, setThumbnail] = (0, import_react.useState)(reel.thumbnail);
	const [videoUrl, setVideoUrl] = (0, import_react.useState)(reel.videoUrl || "");
	const [createdAt, setCreatedAt] = (0, import_react.useState)(reel.createdAt);
	const [duration, setDuration] = (0, import_react.useState)(reel.duration);
	const [views, setViews] = (0, import_react.useState)(formatViewsDisplay(reel.insights.views));
	const [likes, setLikes] = (0, import_react.useState)(formatNumber(reel.insights.likes));
	const [comments, setComments] = (0, import_react.useState)(formatNumber(reel.insights.comments));
	const [shares, setShares] = (0, import_react.useState)(formatNumber(reel.insights.shares));
	const [saves, setSaves] = (0, import_react.useState)(formatNumber(reel.insights.saves));
	const [uploading, setUploading] = (0, import_react.useState)(null);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const handleThumbnailChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploading("thumbnail");
		setProgress(0);
		try {
			const result = await uploadToCloudinary(file, setProgress);
			setThumbnail(result.secure_url);
		} catch (err) {
			console.error("Thumbnail upload failed:", err);
			alert("Thumbnail upload failed: " + (err instanceof Error ? err.message : "Network error"));
		} finally {
			setUploading(null);
			setProgress(0);
			e.target.value = "";
		}
	};
	const handleVideoChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploading("video");
		setProgress(0);
		try {
			const result = await uploadToCloudinary(file, setProgress);
			setVideoUrl(result.secure_url);
		} catch (err) {
			console.error("Video upload failed:", err);
			alert("Video upload failed: " + (err instanceof Error ? err.message : "Network error"));
		} finally {
			setUploading(null);
			setProgress(0);
			e.target.value = "";
		}
	};
	const handleMusicCoverChange = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploading("musicCover");
		setProgress(0);
		try {
			const result = await uploadToCloudinary(file, setProgress);
			setMusicCover(result.secure_url);
		} catch (err) {
			alert("Music cover upload failed: " + (err instanceof Error ? err.message : "Network error"));
		} finally {
			setUploading(null);
			setProgress(0);
			e.target.value = "";
		}
	};
	const handleSave = () => {
		onSave({
			...reel,
			title,
			description,
			tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
			music,
			musicCover: musicCover || void 0,
			musicHidden,
			username,
			thumbnail,
			videoUrl: videoUrl || void 0,
			createdAt,
			duration,
			insights: {
				...reel.insights,
				views: parseInputNumber(views),
				likes: parseInputNumber(likes),
				comments: parseInputNumber(comments),
				shares: parseInputNumber(shares),
				saves: parseInputNumber(saves)
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[80] bg-black/60 flex items-end justify-center",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-lg min-h-0 max-h-[85dvh] overflow-y-auto overscroll-contain touch-pan-y bg-card rounded-t-2xl",
			style: { WebkitOverflowScrolling: "touch" },
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-foreground font-bold text-lg",
					children: "Edit Reel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleSave,
						className: "flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), "Done"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-2 hover:bg-secondary rounded-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5 text-muted-foreground" })
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 border border-border relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: thumbnail,
								alt: "",
								className: "w-full h-full object-cover"
							}), uploading === "thumbnail" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 bg-black/60 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-white text-xs font-bold",
									children: [progress, "%"]
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: `flex items-center gap-1.5 text-[hsl(var(--tiktok-cyan))] text-[13px] font-semibold cursor-pointer ${uploading ? "opacity-50 pointer-events-none" : ""}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "📷" }),
									" Change Thumbnail",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleThumbnailChange,
										className: "hidden"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: `flex items-center gap-1.5 text-primary text-[13px] font-semibold cursor-pointer ${uploading ? "opacity-50 pointer-events-none" : ""}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎬" }),
									" ",
									videoUrl ? "Change Video" : "Upload Video",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "video/*",
										onChange: handleVideoChange,
										className: "hidden"
									})
								]
							})]
						})]
					}),
					uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-full bg-secondary rounded-full h-1.5 overflow-hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-primary rounded-full transition-all duration-300",
							style: { width: `${progress}%` }
						})
					}),
					videoUrl && !uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-lg overflow-hidden border border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							src: videoUrl,
							className: "w-full h-32 object-cover",
							controls: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Username",
						value: username,
						onChange: setUsername
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Title",
						value: title,
						onChange: setTitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldArea, {
						label: "Caption / Description",
						value: description,
						onChange: setDescription
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Tags (comma separated)",
						value: tags,
						onChange: setTags
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Music / Song name",
								value: music,
								onChange: setMusic
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-12 h-12 rounded-md overflow-hidden flex-shrink-0 border border-border bg-secondary flex items-center justify-center",
										children: musicCover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: musicCover,
											alt: "",
											className: "w-full h-full object-cover"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-5 h-5 text-muted-foreground" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: `flex items-center gap-1.5 text-[hsl(var(--tiktok-cyan))] text-[13px] font-semibold cursor-pointer ${uploading ? "opacity-50 pointer-events-none" : ""}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎵" }),
											" ",
											musicCover ? "Change Music Cover" : "Upload Music Cover",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												accept: "image/*",
												onChange: handleMusicCoverChange,
												className: "hidden"
											})
										]
									}),
									musicCover && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setMusicCover(""),
										className: "text-xs text-muted-foreground underline",
										children: "Remove"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm text-foreground cursor-pointer select-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: musicHidden,
									onChange: (e) => setMusicHidden(e.target.checked),
									className: "w-4 h-4 accent-primary"
								}), "Hide music from video (don't show sound name & cover)"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Posted Date",
							value: createdAt,
							onChange: setCreatedAt
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Duration",
							value: duration,
							onChange: setDuration
						})]
					}),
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
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
								label: "Views",
								value: views,
								onChange: setViews
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
								label: "Likes",
								value: likes,
								onChange: setLikes
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
								label: "Comments",
								value: comments,
								onChange: setComments
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
								label: "Shares",
								value: shares,
								onChange: setShares
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
								label: "Saves",
								value: saves,
								onChange: setSaves
							})
						]
					})
				]
			})]
		})
	});
};
var Field = ({ label, value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
	className: "text-xs text-muted-foreground font-medium mb-0.5 block",
	children: label
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
	type: "text",
	value,
	onChange: (e) => onChange(e.target.value),
	className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none"
})] });
var FieldArea = ({ label, value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
	className: "text-xs text-muted-foreground font-medium mb-0.5 block",
	children: label
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
	value,
	onChange: (e) => onChange(e.target.value),
	rows: 3,
	className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none resize-none"
})] });
var NumField = ({ label, value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
	className: "text-xs text-muted-foreground font-medium mb-0.5 block",
	children: label
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
	type: "text",
	value,
	onChange: (e) => onChange(e.target.value),
	className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none"
})] });
//#endregion
export { VideoDetail as default };
