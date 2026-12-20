import { r as __toESM } from "../_runtime.mjs";
import { i as parseInputNumber } from "./utils-yBW7KVpQ.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { D as Heart, F as CirclePlay, L as CircleAlert, V as Bookmark, f as Search, p as Save, t as X, v as Music } from "../_libs/lucide-react.mjs";
import { n as playableVideoUrl } from "./videoUrls-DuDGlYIc.mjs";
import { n as formatViewsDisplay, t as formatNumber } from "./mockData-X9rU4ALW.mjs";
import { t as uploadToCloudinary } from "./cloudinary-Dj6pqrjT.mjs";
import { t as ExpandableCaption } from "./ExpandableCaption-TB7wJzGn.mjs";
import { n as ShareIcon, t as CommentIcon } from "./ShareIcon-D1KJ4HOu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/HomeFeed-B-tPYPSV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HomeFeed = ({ reels, onSave }) => {
	const [activeTopTab, setActiveTopTab] = (0, import_react.useState)("foryou");
	const [editingReel, setEditingReel] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-30 min-h-0 bg-black",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pb-2 max-w-lg mx-auto pt-safe pl-safe pr-safe",
				style: { paddingTop: "calc(env(safe-area-inset-top, 0px) + 12px)" },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setActiveTopTab("explore"),
								className: `text-[16px] transition-colors ${activeTopTab === "explore" ? "text-white font-bold" : "text-white/60 font-medium"}`,
								children: "Community"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setActiveTopTab("following"),
									className: `text-[16px] transition-colors ${activeTopTab === "following" ? "text-white font-bold" : "text-white/60 font-medium"}`,
									children: "Following"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setActiveTopTab("foryou"),
								className: `relative text-[16px] transition-colors ${activeTopTab === "foryou" ? "text-white font-bold" : "text-white/60 font-medium"}`,
								children: ["For You", activeTopTab === "foryou" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-white rounded-full" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-6 h-6 text-white" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-[100dvh] min-h-0 overflow-y-scroll snap-y snap-proximity scrollbar-hide max-w-lg mx-auto overscroll-y-contain touch-pan-y",
				style: {
					scrollbarWidth: "none",
					msOverflowStyle: "none",
					WebkitOverflowScrolling: "touch"
				},
				children: reels.map((reel) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedCard, { reel }, reel.id))
			}),
			editingReel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeFeedEditSheet, {
				reel: editingReel,
				onSave: (updated) => {
					onSave?.(updated);
					setEditingReel(null);
				},
				onClose: () => setEditingReel(null)
			})
		]
	});
};
var FeedCard = (0, import_react.memo)(({ reel }) => {
	const ins = reel.insights;
	const [isNear, setIsNear] = (0, import_react.useState)(false);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [videoError, setVideoError] = (0, import_react.useState)(false);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const mutedRef = (0, import_react.useRef)(false);
	const videoRef = (0, import_react.useRef)(null);
	const containerRef = (0, import_react.useRef)(null);
	const [liked, setLiked] = (0, import_react.useState)(false);
	const [likePop, setLikePop] = (0, import_react.useState)(0);
	const [bursts, setBursts] = (0, import_react.useState)([]);
	const tapTimer = (0, import_react.useRef)(null);
	const lastTap = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		const container = containerRef.current;
		if (!container) return;
		const nearObserver = new IntersectionObserver(([entry]) => setIsNear(entry.isIntersecting), { rootMargin: "100% 0px 100% 0px" });
		nearObserver.observe(container);
		return () => nearObserver.disconnect();
	}, []);
	const isVisibleRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		const container = containerRef.current;
		if (!video || !container) return;
		const playIfShould = () => {
			if (isVisibleRef.current && document.visibilityState === "visible") {
				video.muted = mutedRef.current;
				video.play().then(() => setPlaying(true)).catch((error) => {
					if (error instanceof DOMException && error.name === "NotAllowedError" && !mutedRef.current) {
						mutedRef.current = true;
						setMuted(true);
						video.muted = true;
						video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
					} else if (!(error instanceof DOMException && error.name === "AbortError")) setPlaying(false);
				});
			} else {
				video.pause();
				setPlaying(false);
			}
		};
		const observer = new IntersectionObserver(([entry]) => {
			isVisibleRef.current = entry.isIntersecting;
			playIfShould();
		}, { threshold: .6 });
		observer.observe(container);
		const onVisibility = () => playIfShould();
		const onPageHide = () => video.pause();
		document.addEventListener("visibilitychange", onVisibility);
		window.addEventListener("pagehide", onPageHide);
		window.addEventListener("blur", onPageHide);
		window.addEventListener("focus", onVisibility);
		return () => {
			observer.disconnect();
			document.removeEventListener("visibilitychange", onVisibility);
			window.removeEventListener("pagehide", onPageHide);
			window.removeEventListener("blur", onPageHide);
			window.removeEventListener("focus", onVisibility);
			video.pause();
			if (!video.isConnected) {
				video.removeAttribute("src");
				video.load();
			}
		};
	}, [isNear, reel.videoUrl]);
	const togglePlayback = (0, import_react.useCallback)(() => {
		const video = videoRef.current;
		if (!video) return;
		if (video.paused) {
			setVideoError(false);
			mutedRef.current = false;
			setMuted(false);
			video.muted = false;
			if (video.error || video.readyState === HTMLMediaElement.HAVE_NOTHING) video.load();
			video.play().catch(() => {
				const retry = () => video.play().catch(() => {
					setPlaying(false);
					setVideoError(true);
				});
				video.addEventListener("canplay", retry, { once: true });
			});
		} else video.pause();
	}, []);
	const handleTap = (e) => {
		const now = Date.now();
		if (now - lastTap.current < 300) {
			if (tapTimer.current) {
				clearTimeout(tapTimer.current);
				tapTimer.current = null;
			}
			const rect = containerRef.current?.getBoundingClientRect();
			const id = now + Math.random();
			setBursts((b) => [...b, {
				id,
				x: e.clientX - (rect?.left ?? 0),
				y: e.clientY - (rect?.top ?? 0),
				r: Math.round(Math.random() * 40 - 20)
			}]);
			setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 900);
			if (!liked) {
				setLiked(true);
				setLikePop((n) => n + 1);
			}
			lastTap.current = now;
			return;
		}
		lastTap.current = now;
		tapTimer.current = setTimeout(() => {
			tapTimer.current = null;
			togglePlayback();
		}, 300);
	};
	const toggleLike = (e) => {
		e.stopPropagation();
		setLiked((v) => !v);
		setLikePop((n) => n + 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: "relative w-full h-[100dvh] snap-start flex-shrink-0 select-none",
		onClick: handleTap,
		onContextMenu: (e) => e.preventDefault(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full h-full",
				children: [
					reel.videoUrl && isNear ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: videoRef,
						src: playableVideoUrl(reel.videoUrl),
						className: "absolute inset-0 w-full h-full object-cover",
						loop: true,
						muted,
						playsInline: true,
						preload: "none",
						poster: reel.thumbnail,
						onPlay: () => setPlaying(true),
						onPause: () => setPlaying(false),
						onError: () => {
							setVideoError(true);
							setPlaying(false);
						}
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: reel.thumbnail,
						alt: reel.title,
						loading: "lazy",
						decoding: "async",
						className: "absolute inset-0 w-full h-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0",
						style: { background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 15%, transparent 50%, rgba(0,0,0,0.85) 100%)" }
					}),
					bursts.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
						className: "like-burst pointer-events-none absolute z-20 w-24 h-24 text-[#fe2c55]",
						fill: "currentColor",
						style: {
							left: b.x - 48,
							top: b.y - 48,
							["--r"]: `${b.r}deg`
						}
					}, b.id)),
					reel.videoUrl && !playing && !videoError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute inset-0 z-10 flex items-center justify-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, {
							className: "h-16 w-16 text-white/90 drop-shadow-lg",
							fill: "currentColor"
						})
					}),
					videoError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pointer-events-none absolute inset-x-4 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center gap-2 rounded-lg bg-black/60 px-4 py-3 text-sm font-semibold text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-5 w-5" }), " Video could not be loaded"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute left-0 right-14 z-10 px-4",
						style: { bottom: "calc(4rem + env(safe-area-inset-bottom, 0px))" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-white font-bold text-[16px] drop-shadow-lg mb-1.5",
								children: reel.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpandableCaption, {
								text: reel.description,
								className: "mb-1.5"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 mt-2",
								children: [reel.musicCover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: reel.musicCover,
									alt: "",
									className: "w-5 h-5 rounded-sm object-cover flex-shrink-0"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-4 h-4 text-white flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-white text-[13px] drop-shadow-lg truncate",
									children: reel.music
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute right-3 bottom-36 z-10 flex flex-col items-center gap-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mb-3",
						children: [localStorage.getItem("user_has_story") === "1" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-[52px] h-[52px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `absolute inset-0 rounded-full animate-spin ${playing ? "" : "[animation-play-state:paused]"}`,
								style: {
									animationDuration: "2.5s",
									background: "conic-gradient(#20d5ec, #2ee59d, #20d5ec, #1fb8f0, #20d5ec)"
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-[3px] rounded-full overflow-hidden bg-black p-[2px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: localStorage.getItem("user_avatar") || "/assets/avatar-eyXByq_0.jpg",
									alt: "",
									className: "w-full h-full rounded-full object-cover"
								})
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 rounded-full overflow-hidden border-[2px] border-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: localStorage.getItem("user_avatar") || "/assets/avatar-eyXByq_0.jpg",
								alt: "",
								className: "w-full h-full object-cover"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[hsl(var(--tiktok-red))] flex items-center justify-center text-white text-[15px] font-bold leading-none",
							children: "+"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Like",
							onClick: toggleLike,
							className: "p-0 bg-transparent",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
								className: `w-8 h-8 drop-shadow-lg ${liked ? "text-[#fe2c55] like-pop" : "text-white"}`,
								fill: "currentColor"
							}, likePop)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white text-[12px] font-semibold mt-1 drop-shadow-lg",
							children: formatNumber(ins.likes + (liked ? 1 : 0))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentIcon, {
							className: "w-8 h-8",
							invert: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white text-[12px] font-semibold mt-1 drop-shadow-lg",
							children: formatNumber(ins.comments)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
							className: "w-8 h-8 text-white drop-shadow-lg",
							fill: "currentColor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white text-[12px] font-semibold mt-1 drop-shadow-lg",
							children: formatNumber(ins.saves)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareIcon, {
							className: "w-8 h-8 drop-shadow-lg",
							variant: "white"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-white text-[12px] font-semibold mt-1 drop-shadow-lg",
							children: formatNumber(ins.shares)
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-3 z-10",
				style: { bottom: "calc(68px + env(safe-area-inset-bottom, 0px))" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `w-[40px] h-[40px] rounded-full overflow-hidden border-[5px] border-[#282828] animate-spin ${playing ? "" : "[animation-play-state:paused]"}`,
					style: { animationDuration: "3s" },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: reel.musicCover || localStorage.getItem("user_avatar") || "/assets/avatar-eyXByq_0.jpg",
						alt: "",
						className: "w-full h-full object-cover"
					})
				})
			})
		]
	});
});
FeedCard.displayName = "FeedCard";
var HomeFeedEditSheet = ({ reel, onSave, onClose }) => {
	const [title, setTitle] = (0, import_react.useState)(reel.title);
	const [description, setDescription] = (0, import_react.useState)(reel.description);
	const [tags, setTags] = (0, import_react.useState)(reel.tags.join(", "));
	const [music, setMusic] = (0, import_react.useState)(reel.music);
	const [username, setUsername] = (0, import_react.useState)(reel.username);
	const [thumbnail, setThumbnail] = (0, import_react.useState)(reel.thumbnail);
	const [videoUrl, setVideoUrl] = (0, import_react.useState)(reel.videoUrl || "");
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
	const handleSave = () => {
		onSave({
			...reel,
			title,
			description,
			music,
			username,
			thumbnail,
			tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
			videoUrl: videoUrl || void 0,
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
			className: "w-full max-w-lg bg-card rounded-t-2xl max-h-[85vh] overflow-y-auto",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-foreground font-bold text-lg",
					children: "Edit Reel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleSave,
						disabled: !!uploading,
						className: `flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold ${uploading ? "bg-[#8a8b91] text-white cursor-not-allowed" : "bg-primary text-primary-foreground"}`,
						children: uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							"Processing... ",
							progress,
							"%"
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), "Done"] })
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
									uploading === "thumbnail" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "📷" }),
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
									uploading === "video" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🎬" }),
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Music",
						value: music,
						onChange: setMusic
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
export { HomeFeed as default };
