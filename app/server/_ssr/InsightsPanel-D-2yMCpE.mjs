import { r as __toESM } from "../_runtime.mjs";
import { i as parseInputNumber, n as formatDuration, r as parseDuration } from "./utils-yBW7KVpQ.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-C-ShwT2F.mjs";
import { a as organicViewsByDay, s as reelViewerTypes } from "./organicInsights-CrY7-aq4.mjs";
import { a as orderedAudienceRegions, r as formatCountryPercentage } from "./bulkInsights-7_3Eh8-u.mjs";
import { D as Heart, R as ChevronRight, T as Info, V as Bookmark, W as ArrowLeft, _ as Play, i as Upload, t as X } from "../_libs/lucide-react.mjs";
import { n as formatViewsDisplay, t as formatNumber } from "./mockData-X9rU4ALW.mjs";
import { n as ShareIcon, t as CommentIcon } from "./ShareIcon-D1KJ4HOu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/InsightsPanel-D-2yMCpE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var formatDurationDisplay = (raw) => {
	if (!raw) return "0s";
	const trimmed = raw.trim();
	if (/s$/i.test(trimmed)) return trimmed;
	const mmss = trimmed.match(/^(\d+):(\d{2})$/);
	if (mmss) return `${parseInt(mmss[1]) * 60 + parseInt(mmss[2])}s`;
	const n = trimmed.match(/[\d.]+/);
	return n ? `${n[0]}s` : trimmed;
};
var formatCount = (n) => {
	if (!Number.isFinite(n)) return "0";
	if (n >= 1e6) return Math.floor(n / 1e5) / 10 + "M";
	if (n >= 1e4) return Math.floor(n / 1e3) + "K";
	return n.toLocaleString("en-US");
};
var formatInsightMoment = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
var formatPostedDate = (raw) => {
	if (!raw) return "";
	const d = new Date(raw);
	if (isNaN(d.getTime())) return raw;
	return `${d.toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric"
	})}, ${/\d{1,2}:\d{2}/.test(raw) || raw.includes("T") ? d.toLocaleTimeString("en-US", {
		hour: "numeric",
		minute: "2-digit",
		hour12: true
	}) : "7:00 PM"}`;
};
var ReelEditScopeContext = (0, import_react.createContext)("");
var TikTokDots = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "tiktok-loader my-4",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tiktok-dot tiktok-dot-cyan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tiktok-dot tiktok-dot-red" })]
});
var SkeletonCard = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "w-full space-y-6",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 px-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-10 h-10 rounded-full skeleton" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-24 skeleton" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-16 skeleton opacity-50" })]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-3 gap-3 px-2",
			children: [
				1,
				2,
				3,
				4,
				5
			].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20 bg-muted/10 rounded-xl skeleton" }, i))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-44 w-full bg-muted/10 rounded-2xl skeleton" })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3 px-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-12 w-full skeleton rounded-xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-12 w-full skeleton rounded-xl" })]
		})
	]
});
var InsightsPanel = ({ reel, onClose, onSave }) => {
	const [localReel, setLocalReel] = (0, import_react.useState)(reel);
	const localReelRef = (0, import_react.useRef)(reel);
	const ins = localReel.insights;
	const [activeTab, setActiveTab] = (0, import_react.useState)("overview");
	const [isEditing, setIsEditing] = (0, import_react.useState)(false);
	const [isLoading, setIsLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		setIsLoading(true);
		const t = setTimeout(() => setIsLoading(false), 1500);
		return () => clearTimeout(t);
	}, [reel.id]);
	(0, import_react.useEffect)(() => {
		setLocalReel(reel);
		localReelRef.current = reel;
	}, [reel]);
	const commitLocalReel = (next) => {
		localReelRef.current = next;
		setLocalReel(next);
	};
	const toggleEditMode = () => {
		setIsEditing((prev) => !prev);
		if (navigator.vibrate) navigator.vibrate(30);
	};
	const updateReel = (updates) => {
		const next = {
			...localReelRef.current,
			...updates
		};
		commitLocalReel(next);
	};
	const updateInsights = (updates) => {
		const current = localReelRef.current;
		const next = {
			...current,
			insights: {
				...current.insights,
				...updates
			}
		};
		commitLocalReel(next);
	};
	const handleTabChange = (tab) => {
		if (tab === activeTab) return;
		setActiveTab(tab);
	};
	const handleDone = () => {
		const active = document.activeElement;
		if (active?.isContentEditable) active.blur();
		setTimeout(() => {
			onSave?.(localReelRef.current);
			setIsEditing(false);
		}, 0);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReelEditScopeContext.Provider, {
		value: localReel.id,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-[60] min-h-0 bg-[#f7f7f8] dark:bg-[#141414] overflow-y-auto scrollbar-hide text-foreground overscroll-y-contain touch-pan-y",
			style: { WebkitOverflowScrolling: "touch" },
			onContextMenu: (e) => e.preventDefault(),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-lg mx-auto min-h-screen flex flex-col bg-[#f7f7f8] dark:bg-[#141414] shadow-2xl relative border-x border-border/50",
				children: [
					isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-x-0 top-14 bottom-0 z-40 bg-[#f7f7f8] dark:bg-[#141414] px-4 pt-2 animate-in fade-in",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TikTokDots, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkeletonCard, {})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sticky top-0 bg-[#f7f7f8] dark:bg-[#141414] z-10 pt-safe pl-safe pr-safe",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center h-[52px] px-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: onClose,
									className: "p-1 -ml-1 relative z-10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-7 h-7 text-foreground" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "fixed z-[70] -translate-x-1/2 -translate-y-1/2 text-center font-bold text-[16px] tracking-normal cursor-pointer select-none pointer-events-none whitespace-nowrap font-sans",
									style: {
										left: "calc(env(safe-area-inset-left, 0px) + (100vw - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)) / 2)",
										top: "calc(env(safe-area-inset-top, 0px) + 26px)"
									},
									onClick: toggleEditMode,
									children: isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary animate-pulse pointer-events-auto",
										children: "Edit Mode"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pointer-events-auto",
										children: "Video analysis"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ml-auto relative z-10",
									children: isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: handleDone,
										className: "bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-[13px] font-black shadow-lg shadow-primary/20 shrink-0",
										children: "Done"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-border bg-card shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
												className: "w-3.5 h-3.5 text-foreground",
												viewBox: "0 0 24 24",
												fill: "currentColor",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "absolute -bottom-[1px] -right-[1px] bg-card rounded-full p-[0.3px]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
													className: "w-2 h-2 text-foreground",
													viewBox: "0 0 24 24",
													fill: "currentColor",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.46 21z" })
												})
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-black tracking-tight text-foreground whitespace-nowrap",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
												val: "TikTok Studio",
												isEditing
											})
										})]
									})
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center pt-5 pb-0 bg-[#f7f7f8] dark:bg-[#141414]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-[90px] h-[120px] rounded-xl overflow-hidden relative mb-2 border border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage, { isEditing }), !isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: localReel.thumbnail,
									alt: "",
									className: "w-full h-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute bottom-1.5 inset-x-0 flex justify-center pointer-events-none",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-white text-[12px] font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]",
										children: formatDurationDisplay(localReel.duration)
									})
								})] })]
							}),
							isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-foreground text-[13px] font-bold mb-2",
								children: ["Duration: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: localReel.duration,
									isEditing,
									onUpdate: (v) => updateReel({ duration: v })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground text-[13.5px] font-bold mb-4",
								children: ["Posted on ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: formatPostedDate(localReel.createdAt),
									isEditing,
									onUpdate: (v) => updateReel({ createdAt: v })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center w-full px-4 mb-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickStat, {
										icon: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
											...props,
											fill: "currentColor",
											strokeWidth: 1.5
										}),
										value: formatCount(ins.views),
										label: "views",
										id: "quick-stat-views",
										isEditing,
										onUpdate: (v) => updateInsights({ views: parseInputNumber(v) })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickStat, {
										icon: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
											...props,
											fill: "currentColor",
											strokeWidth: 1.5
										}),
										value: formatCount(ins.likes),
										label: "likes",
										id: "quick-stat-likes",
										isEditing,
										onUpdate: (v) => updateInsights({ likes: parseInputNumber(v) })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickStat, {
										icon: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentIcon, {
											...props,
											className: "w-[18px] h-[18px]"
										}),
										value: formatCount(ins.comments),
										label: "comments",
										id: "quick-stat-comments",
										isEditing,
										onUpdate: (v) => updateInsights({ comments: parseInputNumber(v) })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickStat, {
										icon: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareIcon, {
											...props,
											className: "w-[18px] h-[18px]",
											variant: "muted"
										}),
										value: formatCount(ins.shares),
										label: "shares",
										id: "quick-stat-shares",
										isEditing,
										onUpdate: (v) => updateInsights({ shares: parseInputNumber(v) })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Divider, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickStat, {
										icon: (props) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
											...props,
											fill: "currentColor",
											strokeWidth: 1.5
										}),
										value: formatCount(ins.saves),
										label: "saves",
										id: "quick-stat-saves",
										isEditing,
										onUpdate: (v) => updateInsights({ saves: parseInputNumber(v) })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative w-full border-b border-border overflow-hidden tab-shadow-right bg-[#f7f7f8] dark:bg-[#141414]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex w-full scrollbar-hide overflow-x-auto px-4 justify-center gap-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
											label: "Inspiration",
											active: activeTab === "inspiration",
											onClick: () => handleTabChange("inspiration"),
											isEditing
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
											label: "Overview",
											active: activeTab === "overview",
											onClick: () => handleTabChange("overview"),
											isEditing
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
											label: "Viewers",
											active: activeTab === "viewers",
											onClick: () => handleTabChange("viewers"),
											isEditing
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabBtn, {
											label: "Engagement",
											active: activeTab === "engagement",
											onClick: () => handleTabChange("engagement"),
											isEditing
										})
									]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pb-0 bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							activeTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OverviewTab, {
								ins,
								reel: localReel,
								isEditing,
								onUpdate: updateInsights
							}),
							activeTab === "viewers" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViewersTab, {
								ins,
								isEditing,
								onUpdate: updateInsights
							}),
							activeTab === "engagement" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EngagementTab, {
								ins,
								reel: localReel,
								isEditing,
								onUpdate: updateInsights
							}),
							activeTab === "inspiration" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InspirationTab, {
								ins,
								reel: localReel,
								isEditing
							})
						] })
					})
				]
			})
		})
	});
};
var EditableVal = ({ val, isEditing, className = "", onUpdate, id }) => {
	const reelId = (0, import_react.useContext)(ReelEditScopeContext);
	const storageKey = id && reelId ? `${reelId}:${id}` : null;
	const getInitialVal = () => {
		if (onUpdate) return val;
		if (typeof window === "undefined") return val;
		try {
			const saved = storageKey ? localStorage.getItem("tiktok_overrides") : null;
			if (saved && storageKey) {
				const overrides = JSON.parse(saved);
				if (overrides[storageKey] !== void 0) return overrides[storageKey];
			}
		} catch (e) {}
		return val;
	};
	const [internalVal, setInternalVal] = (0, import_react.useState)(getInitialVal);
	(0, import_react.useEffect)(() => {
		if (isEditing) return;
		setInternalVal(getInitialVal());
	}, [
		val,
		onUpdate,
		id,
		isEditing
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		contentEditable: isEditing,
		"aria-label": isEditing ? id : void 0,
		suppressContentEditableWarning: true,
		onPointerDown: (e) => {
			if (isEditing) e.stopPropagation();
		},
		onBlur: (e) => {
			const text = e.currentTarget.textContent || "";
			setInternalVal(text);
			try {
				if (storageKey && !onUpdate) {
					const saved = localStorage.getItem("tiktok_overrides");
					const overrides = saved ? JSON.parse(saved) : {};
					overrides[storageKey] = text;
					localStorage.setItem("tiktok_overrides", JSON.stringify(overrides));
				}
			} catch (err) {}
			if (onUpdate) onUpdate(text);
		},
		className: `outline-none transition-all ${isEditing ? "border border-dashed border-[#fe2c55] text-foreground bg-[#fe2c55]/5 rounded px-1 min-w-[20px] inline-block" : ""} ${className}`,
		children: internalVal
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
		className: "w-[170px] h-[95px] overflow-visible",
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
	className: `flex items-center justify-between py-0.5 ${className}`,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-[7px] h-[7px] rounded-full",
			style: { backgroundColor: color }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[13px] font-bold text-foreground truncate",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: label,
				isEditing
			})
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[13px] font-black text-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: pct,
				isEditing,
				onUpdate
			})
		}), showChevron && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3.5 h-3.5 text-muted-foreground/40" })]
	})]
});
var MetricBar = ({ label, value, isEditing, onUpdate, onLabelUpdate, color = "#00a1ff", bgOpacity = "", countryPercentage = false }) => {
	const [currentValue, setCurrentValue] = (0, import_react.useState)(value);
	const [barWidth, setBarWidth] = (0, import_react.useState)(value);
	const [currentLabel, setCurrentLabel] = (0, import_react.useState)(label);
	(0, import_react.useEffect)(() => {
		setCurrentValue(value);
		setBarWidth(value);
	}, [value]);
	(0, import_react.useEffect)(() => {
		setCurrentLabel(label);
	}, [label]);
	const handleUpdate = (v) => {
		const cleaned = v.replace(/[^0-9.]/g, "");
		const num = parseFloat(cleaned);
		if (!isNaN(num)) {
			setBarWidth(num);
			setCurrentValue(num);
			onUpdate?.(num);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between items-center text-[15px] mb-2 font-bold leading-tight",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-foreground/90 truncate pr-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: currentLabel,
				isEditing,
				onUpdate: onLabelUpdate ? (v) => {
					setCurrentLabel(v);
					onLabelUpdate(v);
				} : void 0
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-foreground font-black",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: `${countryPercentage ? formatCountryPercentage(currentValue) : currentValue}%`,
				isEditing,
				onUpdate: handleUpdate
			})
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `w-full h-[12px] bg-[#e5e7eb] dark:bg-[#2a2a2a] overflow-hidden mt-1.5 relative`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-full absolute left-0 top-0 transition-all duration-300",
			style: {
				width: `${barWidth}%`,
				backgroundColor: color + bgOpacity
			}
		})
	})] });
};
var EditableImage = ({ isEditing }) => {
	if (!isEditing) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 z-20 bg-background/40 dark:bg-black/40 flex items-center justify-center cursor-pointer",
		onPointerDown: (e) => e.stopPropagation(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-8 h-8 rounded-full bg-foreground/20 backdrop-blur-md flex items-center justify-center border border-foreground/30",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4 text-foreground" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "file",
			className: "absolute inset-0 opacity-0 cursor-pointer",
			accept: "image/*"
		})]
	});
};
var TabBtn = ({ label, active, onClick, isEditing }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
	onClick,
	className: `whitespace-nowrap pb-[1px] px-1 text-[13.5px] font-black transition-all text-center flex flex-col items-center gap-1 ${active ? "text-foreground" : "text-foreground/45"}`,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
		val: label,
		isEditing
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-[2px] rounded-full transition-all ${active ? "w-[80px] bg-foreground" : "w-0 bg-transparent"}` })]
});
var QuickStat = ({ icon: Icon, value, label, id, isEditing, onUpdate }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex min-w-0 flex-1 flex-col items-center gap-1.5 px-1",
	"aria-label": `${value} ${label}`,
	title: label,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className: "h-[18px] w-[18px] text-muted-foreground",
		"aria-hidden": "true"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-foreground text-[15px] font-semibold leading-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
			val: value,
			isEditing,
			onUpdate,
			id
		})
	})]
});
var Divider = () => null;
var Card = ({ children, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: `bg-card px-4 py-4 rounded-2xl ${className}`,
	children
});
var getDateLabel = (raw, offsetDays = 0) => {
	const base = raw ? new Date(raw) : /* @__PURE__ */ new Date();
	if (isNaN(base.getTime())) return raw || "";
	const d = new Date(base);
	d.setDate(base.getDate() + offsetDays);
	return d.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric"
	});
};
var getVideoDurationSeconds = (duration) => {
	const parts = duration.split(":").map((part) => parseInt(part.replace(/[^0-9]/g, ""), 10));
	if (parts.some(Number.isNaN)) return 24;
	if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
	if (parts.length === 2) return parts[0] * 60 + parts[1];
	return parts[0] || 24;
};
var AnalyticsVideoFrame = ({ src, videoUrl, isEditing, showPlay = true, onProgress, seekRef }) => {
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [loadError, setLoadError] = (0, import_react.useState)(false);
	const videoRef = (0, import_react.useRef)(null);
	const toggle = () => {
		if (!videoUrl || isEditing) return;
		const v = videoRef.current;
		if (!v) return;
		if (playing) {
			v.pause();
			setPlaying(false);
		} else v.play().catch(() => setPlaying(false));
	};
	const handleLoadedMetadata = () => {
		const v = videoRef.current;
		if (!v) return;
		try {
			v.currentTime = Math.min(1, (v.duration || 1) - .01);
		} catch {}
	};
	const handleTimeUpdate = () => {
		const v = videoRef.current;
		if (!v || !onProgress) return;
		const d = v.duration || 0;
		if (d > 0) onProgress(Math.max(0, Math.min(1, v.currentTime / d)));
	};
	(0, import_react.useEffect)(() => {
		if (!seekRef) return;
		seekRef.current = (t) => {
			const v = videoRef.current;
			if (!v) return;
			const d = v.duration || 0;
			if (d > 0) try {
				v.currentTime = t * d;
			} catch {}
		};
		return () => {
			if (seekRef.current) seekRef.current = null;
		};
	}, [seekRef]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "aspect-[16/9] w-full rounded-md overflow-hidden relative mb-4 bg-muted border border-border/70 cursor-pointer",
		onClick: toggle,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage, { isEditing }),
			!isEditing && videoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				src: videoUrl,
				style: { objectPosition: "50% 30%" },
				className: "absolute inset-0 w-full h-full object-cover",
				playsInline: true,
				loop: true,
				muted: !playing,
				preload: "auto",
				onLoadedMetadata: handleLoadedMetadata,
				onTimeUpdate: handleTimeUpdate,
				onPause: () => setPlaying(false),
				onPlay: () => setPlaying(true),
				onError: () => {
					setLoadError(true);
					setPlaying(false);
				}
			}),
			!isEditing && !videoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: "Video preview",
				style: { objectPosition: "50% 30%" },
				className: "absolute inset-0 w-full h-full object-cover"
			}),
			showPlay && !isEditing && !playing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex items-center justify-center pointer-events-none",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-11 h-11 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
						className: "w-5 h-5 text-white ml-0.5",
						fill: "currentColor"
					})
				})
			}),
			!isEditing && loadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-3 top-1/2 z-10 -translate-y-1/2 rounded-md bg-black/60 px-3 py-2 text-center text-xs font-semibold text-white",
				children: "Video could not be loaded"
			})
		]
	});
};
var OverviewTab = ({ ins, reel, isEditing, onUpdate }) => {
	const [selectedMetric, setSelectedMetric] = (0, import_react.useState)("views");
	const [retentionT, setRetentionT] = (0, import_react.useState)(0);
	const retentionSeekRef = (0, import_react.useRef)(null);
	const hasManual = ins.viewsByDay.some((d) => d.manual);
	const rawGraphData = ins.viewsByDay.map((d) => d.views);
	const graphData = hasManual ? rawGraphData : organicViewsByDay(reel.id, ins.views).map((d) => d.views);
	const maxVal = Math.max(...graphData, 1);
	const metricCards = [
		{
			key: "views",
			label: "Video views",
			value: formatViewsDisplay(ins.views),
			rawKey: "views"
		},
		{
			key: "totalPlayTime",
			label: "Total play time",
			value: formatDuration(ins.totalPlayTime),
			rawKey: "totalPlayTime"
		},
		{
			key: "avgWatchTime",
			label: "Average watch time",
			value: `${ins.avgWatchTime}s`,
			rawKey: "avgWatchTime"
		},
		{
			key: "watchedFull",
			label: "Watched full video",
			value: `${ins.watchedFull}%`,
			rawKey: "watchedFull"
		},
		{
			key: "followers",
			label: "New followers",
			value: String(ins.followsFromPost),
			rawKey: "followsFromPost"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-[#f7f7f8] dark:bg-[#141414] px-3 pt-1.5 pb-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white dark:bg-[#1a1a1a] rounded-t-2xl px-4 pt-4 pb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 leading-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-[#111111] dark:text-foreground text-[16px] font-bold leading-none tracking-tight",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: "Key metrics",
								isEditing
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-[13px] h-[13px] text-[#8E8E93]" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[#8E8E93] text-[12px] mt-1 mb-4 font-normal leading-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
							val: `Updated on ${(/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
								month: "numeric",
								day: "numeric",
								year: "numeric"
							})}.`,
							isEditing
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-4",
						children: metricCards.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							"aria-pressed": selectedMetric === m.key,
							onClick: () => setSelectedMetric(m.key),
							className: `rounded-2xl p-3.5 text-left h-auto min-h-[80px] min-w-0 w-full items-start flex flex-col justify-center gap-0 whitespace-normal ${selectedMetric === m.key ? "bg-tiktok-blue/5 border-2 border-tiktok-blue/35 hover:bg-tiktok-blue/10" : "border border-border bg-card hover:bg-muted"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-foreground text-[14px] font-semibold mb-0.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: m.label,
									isEditing
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-full text-foreground text-[24px] font-bold leading-tight break-all",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: m.value,
									isEditing,
									id: `key-metric-${m.key}`,
									onUpdate: (v) => {
										let newVal;
										if (m.key === "totalPlayTime") newVal = parseDuration(v);
										else if (m.key === "avgWatchTime") newVal = parseFloat(v.replace(/[^0-9.]/g, "")) || 0;
										else if (m.key === "watchedFull") {
											const percentage = parseFloat(v.replace(/%/g, ""));
											if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) return;
											newVal = percentage;
										} else newVal = parseInputNumber(v);
										if (m.key === "views") {
											const ratio = newVal / (ins.views || 1);
											const scaledViewsByDay = ins.viewsByDay.map((d) => ({
												...d,
												views: Math.round(d.views * ratio)
											}));
											onUpdate({
												views: newVal,
												viewsByDay: scaledViewsByDay
											});
										} else onUpdate({ [m.rawKey]: newVal });
									}
								})
							})]
						}, m.key))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bg-white dark:bg-[#1a1a1a] rounded-b-2xl px-4 pt-0 pb-3 -mt-px",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrawableGraph, {
					data: graphData,
					days: ins.viewsByDay.map((d, i) => d.day || getDateLabel(reel.createdAt, i)),
					postedAt: reel.createdAt,
					maxVal,
					isEditing,
					pointPositions: ins.viewsByDay.map((d) => d.xPct),
					onUpdatePoint: (idx, patch) => {
						const seed = hasManual ? ins.viewsByDay : ins.viewsByDay.map((d, i) => ({
							...d,
							views: graphData[i] ?? d.views
						}));
						onUpdate({ viewsByDay: seed.map((d, i) => ({
							...d,
							xPct: typeof d.xPct === "number" ? d.xPct : seed.length <= 1 ? 0 : i / (seed.length - 1)
						})).map((d, i) => i === idx ? {
							...d,
							...patch,
							manual: true
						} : d) });
					},
					onCreatePoint: (point) => {
						const seed = hasManual ? ins.viewsByDay : ins.viewsByDay.map((d, i) => ({
							...d,
							views: graphData[i] ?? d.views
						}));
						onUpdate({ viewsByDay: [...seed.map((d, i) => ({
							...d,
							xPct: typeof d.xPct === "number" ? d.xPct : seed.length <= 1 ? 0 : i / (seed.length - 1),
							manual: true
						})), {
							...point,
							manual: true
						}].sort((a, b) => (a.xPct ?? 0) - (b.xPct ?? 0)) });
					}
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#f7f7f8] dark:bg-[#141414] px-3 pt-2.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-foreground text-[18px] font-black tracking-tight",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: ins.retentionHeading ?? "Retention rate",
								isEditing,
								id: "retention-heading",
								onUpdate: (v) => onUpdate({ retentionHeading: v })
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/60" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-foreground text-[14px] font-black mt-3 leading-snug",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: ins.retentionWatchedPrefix ?? "On average, viewers watched",
								isEditing,
								id: "retention-watched-prefix",
								onUpdate: (v) => onUpdate({ retentionWatchedPrefix: v })
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: `${ins.retentionWatchedPct ?? Math.round(ins.avgWatchTime / 30 * 100)}`,
								isEditing,
								id: "retention-watched-pct",
								onUpdate: (v) => onUpdate({ retentionWatchedPct: parseFloat(v.replace(/[^0-9.]/g, "")) || 0 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: ins.retentionWatchedSuffix ?? "% of your video.",
								isEditing,
								id: "retention-watched-suffix",
								onUpdate: (v) => onUpdate({ retentionWatchedSuffix: v })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground text-[13px] mt-1 mb-5 font-medium leading-snug",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: ins.retentionStopPrefix ?? "Most viewers stopped watching at",
								isEditing,
								id: "retention-stop-prefix",
								onUpdate: (v) => onUpdate({ retentionStopPrefix: v })
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: formatInsightMoment(ins.retentionStopSec ?? Math.max(2, Math.floor(ins.avgWatchTime * .3))),
								isEditing,
								id: "retention-stop-sec",
								onUpdate: (v) => onUpdate({ retentionStopSec: Math.max(0, Math.round(parseDuration(v) || 0)) })
							}),
							". ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
								val: ins.retentionDescription ?? "Check out the moment in your video where most viewers lost interest.",
								isEditing,
								id: "retention-desc",
								onUpdate: (v) => onUpdate({ retentionDescription: v })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnalyticsVideoFrame, {
						src: reel.thumbnail,
						videoUrl: reel.videoUrl,
						isEditing,
						onProgress: setRetentionT,
						seekRef: retentionSeekRef
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RetentionScrubber, {
						durationSec: getVideoDurationSeconds(reel.duration),
						isEditing,
						progress: retentionT,
						onSeek: (t) => retentionSeekRef.current?.(t),
						curve: ins.retentionCurve,
						onCurveChange: (pcts) => onUpdate({ retentionCurve: pcts })
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#f7f7f8] dark:bg-[#141414] px-3 pt-2.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-foreground text-[17px] font-black",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
							val: "Traffic sources",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/50" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-[15px]",
					children: [
						{
							label: "For You",
							value: ins.trafficSources.forYouPage,
							key: "forYouPage"
						},
						{
							label: "Personal profile",
							value: ins.trafficSources.profile,
							key: "profile"
						},
						{
							label: "Following",
							value: ins.trafficSources.following,
							key: "following"
						},
						{
							label: "Search",
							value: ins.trafficSources.search,
							key: "search"
						},
						{
							label: "Other",
							value: ins.trafficSources.hashtags,
							key: "hashtags"
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
						label: item.label,
						value: item.value,
						isEditing,
						onUpdate: (v) => onUpdate({ trafficSources: {
							...ins.trafficSources,
							[item.key]: v
						} })
					}, item.label))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#f7f7f8] dark:bg-[#141414] px-3 pt-2.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-foreground text-[17px] font-black",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
							val: "Search queries",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/50" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-[13px] font-medium leading-snug",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: "Each search query has low traffic at the moment. Information will be available once at least 1 query has enough traffic.",
						isEditing
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#f7f7f8] dark:bg-[#141414] px-3 pt-2.5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "w-full flex items-center justify-between text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-foreground text-[15px] font-black",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
							val: "Want more traffic?",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-[13px] mt-1 font-medium",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
							val: "Use Promote to grow your audience.",
							isEditing
						})
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5 text-muted-foreground/70 shrink-0" })]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-[#f7f7f8] dark:bg-[#141414] px-3 pt-2.5 pb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-foreground text-[14.5px] font-black",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
							val: "View data for other posts",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center -space-x-1.5 shrink-0",
						children: [
							reel.thumbnail,
							reel.thumbnail,
							reel.thumbnail
						].map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-8 h-9 rounded-md overflow-hidden border-2 border-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src,
								alt: "",
								className: "w-full h-full object-cover"
							})
						}, i))
					})]
				})
			})
		})
	] });
};
var RETENTION_XS = [
	0,
	12,
	28,
	52,
	82,
	126,
	172,
	224,
	278,
	300
];
var DEFAULT_RETENTION_PCT = [
	100,
	74,
	39,
	15,
	10,
	6,
	4,
	4,
	6,
	4
];
var pctToY = (pct) => 72 - Math.max(0, Math.min(100, pct)) / 100 * 69;
var RetentionScrubber = ({ durationSec, isEditing, progress, onSeek, curve, onCurveChange }) => {
	const [t, setT] = (0, import_react.useState)(0);
	const trackRef = (0, import_react.useRef)(null);
	const svgRef = (0, import_react.useRef)(null);
	const dragging = (0, import_react.useRef)(false);
	const dragPointIdx = (0, import_react.useRef)(null);
	const savedCurve = Array.isArray(curve) && curve.length === RETENTION_XS.length ? curve : null;
	const [localPcts, setLocalPcts] = (0, import_react.useState)(savedCurve || DEFAULT_RETENTION_PCT);
	const pcts = savedCurve || localPcts;
	const points = RETENTION_XS.map((x, i) => [x, pctToY(pcts[i] ?? 0)]);
	(0, import_react.useEffect)(() => {
		if (typeof progress !== "number" || dragging.current) return;
		setT(Math.max(0, Math.min(1, progress)));
	}, [progress]);
	const yAtX = (x) => {
		for (let i = 0; i < points.length - 1; i++) {
			const [x1, y1] = points[i];
			const [x2, y2] = points[i + 1];
			if (x >= x1 && x <= x2) {
				const r = (x - x1) / (x2 - x1 || 1);
				return y1 + (y2 - y1) * r;
			}
		}
		return points[points.length - 1][1];
	};
	const x = t * 300;
	const y = yAtX(x);
	const pct = Math.max(0, Math.min(100, Math.round((72 - y) / 69 * 100)));
	const sec = Math.max(0, Math.min(durationSec, Math.round(t * durationSec)));
	const secLabel = `0:${String(sec).padStart(2, "0")}`;
	const updateFromEvent = (clientX) => {
		if (!trackRef.current) return;
		const rect = trackRef.current.getBoundingClientRect();
		const nt = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
		setT(nt);
		onSeek?.(nt);
	};
	const updatePointFromEvent = (clientY) => {
		if (dragPointIdx.current === null || !svgRef.current) return;
		const rect = svgRef.current.getBoundingClientRect();
		const svgY = (clientY - rect.top) / rect.height * 80;
		const newPct = Math.max(0, Math.min(100, Math.round((72 - svgY) / 69 * 100)));
		const next = pcts.map((p, i) => i === dragPointIdx.current ? newPct : p);
		setLocalPcts(next);
	};
	const commitCurve = () => {
		if (dragPointIdx.current === null) return;
		dragPointIdx.current = null;
		onCurveChange?.(localPcts);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-[90px] w-full pr-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute inset-0 pr-10 flex flex-col justify-between pointer-events-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-dashed border-muted-foreground/40" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-dashed border-muted-foreground/40" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-solid border-muted-foreground/40" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute right-0 top-0 h-full flex flex-col justify-between text-[10.5px] font-bold text-muted-foreground/70 w-9 text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100%" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "50%" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\xA0" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						ref: svgRef,
						className: "absolute inset-0 w-[calc(100%-2.5rem)] h-full overflow-visible",
						viewBox: "0 0 300 80",
						preserveAspectRatio: "none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "retentionGrad",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#7cc4f7",
									stopOpacity: "0.45"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#7cc4f7",
									stopOpacity: "0"
								})]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: `M${points.map((p) => p.join(",")).join(" L")} L300,80 L0,80 Z`,
								fill: "url(#retentionGrad)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
								points: points.map((p) => p.join(",")).join(" "),
								fill: "none",
								stroke: "#7cc4f7",
								strokeWidth: "2",
								vectorEffect: "non-scaling-stroke",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: x,
								y1: "0",
								x2: x,
								y2: "80",
								stroke: "#7cc4f7",
								strokeWidth: "0.8",
								opacity: "0.6",
								vectorEffect: "non-scaling-stroke",
								style: { transition: "x1 120ms linear, x2 120ms linear" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: x,
								cy: y,
								r: "4",
								fill: "hsl(var(--card))",
								stroke: "#7cc4f7",
								strokeWidth: "2",
								vectorEffect: "non-scaling-stroke",
								style: { transition: "cx 120ms linear, cy 120ms linear" }
							}),
							isEditing && points.map(([px, py], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: px,
								cy: py,
								r: "6",
								fill: "#7cc4f7",
								stroke: "hsl(var(--card))",
								strokeWidth: "2",
								vectorEffect: "non-scaling-stroke"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: px,
								cy: py,
								r: "16",
								fill: "transparent",
								style: {
									cursor: "ns-resize",
									touchAction: "none"
								},
								onPointerDown: (e) => {
									e.stopPropagation();
									dragPointIdx.current = i;
									e.target.setPointerCapture(e.pointerId);
								},
								onPointerMove: (e) => {
									if (dragPointIdx.current === i) updatePointFromEvent(e.clientY);
								},
								onPointerUp: (e) => {
									try {
										e.target.releasePointerCapture(e.pointerId);
									} catch {}
									commitCurve();
								}
							})] }, i))
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute z-20 pointer-events-none",
						style: {
							left: `calc((100% - 2.5rem) * ${x / 300})`,
							top: `calc(${y / 80 * 100}% - 46px)`,
							transform: "translateX(-50%)",
							transition: "left 120ms linear, top 120ms linear"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md border border-border bg-card shadow-sm text-foreground text-[11px] font-semibold text-center w-[46px] overflow-hidden pointer-events-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "px-1.5 py-1 leading-tight",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
										val: secLabel,
										isEditing,
										id: `retention-time-${Math.round(t * 100)}`
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-border" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "px-1.5 py-1 leading-tight",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
										val: `${pct}%`,
										isEditing,
										id: `retention-pct-${Math.round(t * 100)}`
									})
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pr-10 mt-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: trackRef,
					className: "relative h-6 touch-none select-none",
					onPointerDown: (e) => {
						if (isEditing) return;
						dragging.current = true;
						e.target.setPointerCapture(e.pointerId);
						updateFromEvent(e.clientX);
					},
					onPointerMove: (e) => {
						if (dragging.current) updateFromEvent(e.clientX);
					},
					onPointerUp: (e) => {
						dragging.current = false;
						try {
							e.target.releasePointerCapture(e.pointerId);
						} catch {}
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-foreground/20" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute left-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-foreground",
							style: {
								width: `${t * 100}%`,
								transition: dragging.current ? "none" : "width 120ms linear"
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-card border border-border shadow-md pointer-events-none",
							style: {
								left: `calc(${t * 100}% - 10px)`,
								transition: dragging.current ? "none" : "left 120ms linear"
							}
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between text-[11px] text-muted-foreground/70 mt-1.5 font-bold pr-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
					val: `00:${String(sec).padStart(2, "0")} (${pct}%)`,
					isEditing,
					id: `retention-bottom-${Math.round(t * 100)}`
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
					val: `0:${String(durationSec).padStart(2, "0")}`,
					isEditing,
					id: "retention-duration"
				}) })]
			})
		]
	});
};
var LIKES_XS = [
	0,
	20,
	50,
	90,
	140,
	190,
	240,
	290,
	300
];
var DEFAULT_LIKES_PCT = [
	87,
	50,
	30,
	23,
	20,
	17,
	18,
	13,
	13
];
var likesPctToY = (pct) => 60 - Math.max(0, Math.min(100, pct)) / 100 * 60;
var LikesScrubber = ({ isEditing, curve, axisLabels, footerLabels, onCurveChange, onAxisChange, onFooterChange }) => {
	const svgRef = (0, import_react.useRef)(null);
	const dragPointIdx = (0, import_react.useRef)(null);
	const savedCurve = Array.isArray(curve) && curve.length === LIKES_XS.length ? curve : null;
	const [localPcts, setLocalPcts] = (0, import_react.useState)(savedCurve || DEFAULT_LIKES_PCT);
	const [isDragging, setIsDragging] = (0, import_react.useState)(false);
	const pcts = isDragging ? localPcts : savedCurve || localPcts;
	const points = LIKES_XS.map((x, i) => [x, likesPctToY(pcts[i] ?? 0)]);
	const updatePointFromEvent = (clientY) => {
		if (dragPointIdx.current === null || !svgRef.current) return;
		const rect = svgRef.current.getBoundingClientRect();
		const svgY = (clientY - rect.top) / rect.height * 60;
		const newPct = Math.max(0, Math.min(100, Math.round((60 - svgY) / 60 * 100)));
		const next = pcts.map((p, i) => i === dragPointIdx.current ? newPct : p);
		setLocalPcts(next);
	};
	const commitCurve = () => {
		if (dragPointIdx.current === null) return;
		dragPointIdx.current = null;
		setIsDragging(false);
		onCurveChange?.(localPcts);
	};
	const axis = Array.isArray(axisLabels) && axisLabels.length === 3 ? axisLabels : [
		"60%",
		"40%",
		"20%"
	];
	const footer = Array.isArray(footerLabels) && footerLabels.length === 2 ? footerLabels : ["00:20 (0%)", "00:20"];
	const setFooter = (i, v) => {
		const next = [...footer];
		next[i] = v;
		onFooterChange?.(next);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative h-[70px] w-full pr-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 pr-10 flex flex-col justify-between pointer-events-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-dashed border-muted-foreground/40" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-dashed border-muted-foreground/40" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-solid border-muted-foreground/40" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute right-0 top-0 h-full flex flex-col justify-between text-[10.5px] font-bold text-muted-foreground/70 w-9 text-right",
					children: axis.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: a,
						isEditing,
						onUpdate: onAxisChange ? (v) => {
							const n = [...axis];
							n[i] = v;
							onAxisChange(n);
						} : void 0
					}) }, i))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					ref: svgRef,
					className: "absolute inset-0 w-[calc(100%-2.5rem)] h-full overflow-visible",
					viewBox: "0 0 300 60",
					preserveAspectRatio: "none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: "likesGrad",
							x1: "0",
							y1: "0",
							x2: "0",
							y2: "1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0%",
								stopColor: "#7cc4f7",
								stopOpacity: "0.35"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "100%",
								stopColor: "#7cc4f7",
								stopOpacity: "0"
							})]
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
							d: `M${points.map((p) => p.join(",")).join(" L")} L300,60 L0,60 Z`,
							fill: "url(#likesGrad)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
							points: points.map((p) => p.join(",")).join(" "),
							fill: "none",
							stroke: "#7cc4f7",
							strokeWidth: "2",
							vectorEffect: "non-scaling-stroke",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						}),
						isEditing && points.map(([px, py], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: px,
							cy: py,
							r: "6",
							fill: "#7cc4f7",
							stroke: "hsl(var(--card))",
							strokeWidth: "2",
							vectorEffect: "non-scaling-stroke"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
							cx: px,
							cy: py,
							r: "16",
							fill: "transparent",
							style: {
								cursor: "ns-resize",
								touchAction: "none"
							},
							onPointerDown: (e) => {
								e.stopPropagation();
								dragPointIdx.current = i;
								setIsDragging(true);
								e.target.setPointerCapture(e.pointerId);
							},
							onPointerMove: (e) => {
								if (dragPointIdx.current === i) updatePointFromEvent(e.clientY);
							},
							onPointerUp: (e) => {
								try {
									e.target.releasePointerCapture(e.pointerId);
								} catch {}
								commitCurve();
							}
						})] }, i))
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative h-[18px] mt-3 mb-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] bg-[#e5e7eb] dark:bg-[#2a2a2a] rounded-full" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border border-border shadow" })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-[11px] text-muted-foreground/70 mt-2 font-bold",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: footer[0],
				isEditing,
				onUpdate: onFooterChange ? (v) => setFooter(0, v) : void 0
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: footer[1],
				isEditing,
				onUpdate: onFooterChange ? (v) => setFooter(1, v) : void 0
			}) })]
		})
	] });
};
var DrawableGraph = ({ data, days, postedAt, maxVal, isEditing, pointPositions, onUpdatePoint, onCreatePoint }) => {
	const svgRef = (0, import_react.useRef)(null);
	const areaRef = (0, import_react.useRef)(null);
	const [areaWidth, setAreaWidth] = (0, import_react.useState)(0);
	const isScrubbing = (0, import_react.useRef)(false);
	const editDragIndex = (0, import_react.useRef)(null);
	const editDragScale = (0, import_react.useRef)(null);
	const dragStart = (0, import_react.useRef)(null);
	const hasDraggedPoint = (0, import_react.useRef)(false);
	const isDraftingPoint = (0, import_react.useRef)(false);
	const [draftPoint, setDraftPoint] = (0, import_react.useState)(null);
	const draftPointRef = (0, import_react.useRef)(null);
	const safeData = data.length >= 2 ? data : [
		data[0] || 0,
		0,
		0,
		0,
		0
	];
	const hiddenKey = `insight-hidden-dots-${postedAt || "default"}-${safeData.length}`;
	const [hidden, setHidden] = (0, import_react.useState)(() => {
		try {
			const raw = localStorage.getItem(hiddenKey);
			if (raw) return new Set(JSON.parse(raw));
		} catch {}
		return /* @__PURE__ */ new Set();
	});
	const persistHidden = (s) => {
		try {
			localStorage.setItem(hiddenKey, JSON.stringify([...s]));
		} catch {}
	};
	(0, import_react.useEffect)(() => {
		if (!areaRef.current) return;
		const el = areaRef.current;
		const update = () => setAreaWidth(el.getBoundingClientRect().width);
		update();
		const ro = new ResizeObserver(update);
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	const visibleIdx = safeData.map((_, i) => i).filter((i) => !hidden.has(i));
	const visibleData = visibleIdx.length >= 2 ? visibleIdx.map((i) => safeData[i]) : safeData;
	const effectiveIdx = visibleIdx.length >= 2 ? visibleIdx : safeData.map((_, i) => i);
	const peak = Math.max(...visibleData, 1);
	const paddedMax = Math.max(maxVal, peak) * 1.02;
	const points = visibleData.map((v, j) => {
		const origIdx = effectiveIdx[j];
		const savedX = pointPositions?.[origIdx];
		return {
			x: typeof savedX === "number" && Number.isFinite(savedX) ? Math.max(0, Math.min(300, savedX * 300)) : visibleData.length === 1 ? 0 : j / (visibleData.length - 1) * 300,
			y: 100 - v / paddedMax * 100,
			origIdx
		};
	}).sort((a, b) => a.x - b.x);
	const pathPoints = draftPoint ? [...points, draftPoint].sort((a, b) => a.x - b.x) : points;
	const firstSharpDrop = visibleData.findIndex((value, index) => index > 0 && value <= peak * .08);
	const autoIndex = firstSharpDrop > -1 ? firstSharpDrop : points.reduce((best, point, index) => point.y > points[best].y ? index : best, 0);
	const [userIndex, setUserIndex] = (0, import_react.useState)(null);
	const selectedPoint = points[(userIndex !== null ? Math.min(userIndex, points.length - 1) : null) ?? autoIndex] || points[0];
	const selectedOrigIdx = selectedPoint?.origIdx ?? 0;
	const selectedValue = safeData[selectedOrigIdx] || 0;
	const selectedDay = days[selectedOrigIdx] || getDateLabel(postedAt, selectedOrigIdx);
	const topLabel = formatNumber(Math.ceil(paddedMax / 100) * 100);
	const midHighLabel = formatNumber(Math.round(paddedMax * .6667 / 100) * 100);
	const midLabel = formatNumber(Math.round(paddedMax * .3333 / 100) * 100);
	formatNumber(Math.round(paddedMax * .25 / 100) * 100);
	const pointerPoint = (e) => {
		if (!svgRef.current) return null;
		const rect = svgRef.current.getBoundingClientRect();
		const x = (e.clientX - rect.left) / rect.width * 300;
		const y = (e.clientY - rect.top) / rect.height * 100;
		return {
			x: Math.max(0, Math.min(300, x)),
			y: Math.max(0, Math.min(100, y))
		};
	};
	const pickIndexFromEvent = (e) => {
		const pointer = pointerPoint(e);
		if (!pointer) return null;
		const clamped = Math.max(0, Math.min(300, pointer.x));
		const idx = Math.round(clamped / 300 * (points.length - 1));
		return Math.max(0, Math.min(points.length - 1, idx));
	};
	const pickEditablePointFromEvent = (e) => {
		if (!svgRef.current || points.length === 0) return null;
		const rect = svgRef.current.getBoundingClientRect();
		let best = {
			index: 0,
			distance: Number.POSITIVE_INFINITY
		};
		points.forEach((p, index) => {
			const px = rect.left + p.x / 300 * rect.width;
			const py = rect.top + p.y / 100 * rect.height;
			const distance = Math.hypot(e.clientX - px, e.clientY - py);
			if (distance < best.distance) best = {
				index,
				distance
			};
		});
		return best.distance <= 20 ? best.index : null;
	};
	const valueFromPointerY = (e) => {
		if (!svgRef.current) return null;
		const rect = svgRef.current.getBoundingClientRect();
		const y = (e.clientY - rect.top) / rect.height * 100;
		const clampedY = Math.max(0, Math.min(100, y));
		const scale = editDragScale.current || paddedMax;
		return Math.max(0, Math.round((100 - clampedY) / 100 * scale));
	};
	const resetDragState = () => {
		isScrubbing.current = false;
		editDragIndex.current = null;
		editDragScale.current = null;
		dragStart.current = null;
		hasDraggedPoint.current = false;
		isDraftingPoint.current = false;
	};
	const updateDraftPoint = (next) => {
		draftPointRef.current = next;
		setDraftPoint(next);
	};
	const hideSelected = () => {
		if (points.length <= 2) return;
		const origIdx = selectedOrigIdx;
		const next = new Set(hidden);
		next.add(origIdx);
		setHidden(next);
		persistHidden(next);
		setUserIndex(null);
	};
	const resetHidden = () => {
		const next = /* @__PURE__ */ new Set();
		setHidden(next);
		persistHidden(next);
	};
	const buildLinearPath = (pts) => {
		if (pts.length === 0) return "";
		return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`).join(" ");
	};
	const linePath = buildLinearPath(pathPoints);
	const areaPath = `${linePath} L 300,100 L 0,100 Z`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative pt-[30px] pb-4",
		children: [
			isEditing && hidden.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: resetHidden,
				className: "absolute -top-1 right-[58px] z-40 text-[10px] font-bold text-primary bg-card border border-border rounded-full px-2 py-0.5 shadow-sm",
				children: [
					"Reset dots (",
					hidden.size,
					")"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: areaRef,
				className: "relative h-[220px] pl-0 pr-[58px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute left-0 right-[58px] z-20 pointer-events-none",
						style: {
							top: 0,
							bottom: "18px"
						},
						children: [[
							100,
							66.67,
							33.33
						].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pointer-events-none",
							style: {
								position: "absolute",
								left: 0,
								right: 0,
								top: `${100 - p}%`
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex-1",
								style: {
									height: "1px",
									backgroundImage: "linear-gradient(to right, hsl(var(--muted-foreground) / 0.45) 50%, transparent 50%)",
									backgroundSize: "6px 1px",
									backgroundRepeat: "repeat-x"
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-full ml-2 text-[13px] leading-none font-semibold text-muted-foreground/70 whitespace-nowrap pointer-events-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: p === 100 ? topLabel : p === 66.67 ? midHighLabel : midLabel,
									isEditing,
									id: `insight-y-label-${p}`
								})
							})]
						}, p)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute left-0 right-0 border-t border-muted-foreground/30",
							style: { bottom: 0 }
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						ref: svgRef,
						className: `relative z-10 w-full h-[calc(100%-18px)] overflow-visible touch-none ${isEditing ? "cursor-ns-resize" : "cursor-pointer"}`,
						viewBox: "0 0 300 100",
						preserveAspectRatio: "none",
						onPointerDown: (e) => {
							const pointer = pointerPoint(e);
							if (!pointer) return;
							const editableIdx = isEditing ? pickEditablePointFromEvent(e) : null;
							const idx = isEditing ? editableIdx : pickIndexFromEvent(e);
							isScrubbing.current = true;
							editDragIndex.current = isEditing && idx !== null ? idx : null;
							editDragScale.current = isEditing ? paddedMax : null;
							dragStart.current = {
								x: e.clientX,
								y: e.clientY
							};
							hasDraggedPoint.current = false;
							isDraftingPoint.current = isEditing && idx === null;
							if (isEditing && idx === null) {
								const scale = editDragScale.current || paddedMax;
								const views = Math.max(0, Math.round((100 - pointer.y) / 100 * scale));
								const xPct = Math.max(0, Math.min(1, pointer.x / 300));
								const dayIndex = Math.round(xPct * Math.max(1, safeData.length - 1));
								updateDraftPoint({
									x: pointer.x,
									y: pointer.y,
									xPct,
									views,
									day: getDateLabel(postedAt, dayIndex)
								});
							}
							e.target.setPointerCapture(e.pointerId);
							if (idx !== null) setUserIndex(idx);
							e.stopPropagation();
						},
						onPointerMove: (e) => {
							if (!isScrubbing.current) return;
							if (isEditing && isDraftingPoint.current) {
								const pointer = pointerPoint(e);
								if (!pointer) return;
								const start = dragStart.current;
								if (start && !hasDraggedPoint.current) {
									if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 2) return;
									hasDraggedPoint.current = true;
								}
								const scale = editDragScale.current || paddedMax;
								const views = Math.max(0, Math.round((100 - pointer.y) / 100 * scale));
								if (draftPointRef.current) updateDraftPoint({
									...draftPointRef.current,
									y: pointer.y,
									views
								});
							} else if (isEditing && editDragIndex.current !== null) {
								const start = dragStart.current;
								if (start && !hasDraggedPoint.current) {
									if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 2) return;
									hasDraggedPoint.current = true;
								}
								const idx = editDragIndex.current;
								const origIdx = points[idx]?.origIdx;
								const views = valueFromPointerY(e);
								if (origIdx !== void 0 && views !== null) onUpdatePoint(origIdx, { views });
							} else {
								const idx = pickIndexFromEvent(e);
								if (idx !== null) setUserIndex(idx);
							}
							e.stopPropagation();
						},
						onPointerUp: (e) => {
							if (isDraftingPoint.current && draftPointRef.current) {
								const point = draftPointRef.current;
								onCreatePoint?.({
									views: point.views,
									day: point.day,
									xPct: point.xPct
								});
								updateDraftPoint(null);
							}
							resetDragState();
							try {
								e.target.releasePointerCapture(e.pointerId);
							} catch {}
							e.stopPropagation();
						},
						onPointerLeave: () => {
							if (isDraftingPoint.current && draftPointRef.current) {
								const point = draftPointRef.current;
								onCreatePoint?.({
									views: point.views,
									day: point.day,
									xPct: point.xPct
								});
								updateDraftPoint(null);
							}
							resetDragState();
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
								id: "graphGradV2",
								x1: "0",
								y1: "0",
								x2: "0",
								y2: "1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "#7cc4f7",
										stopOpacity: "0.55"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "60%",
										stopColor: "#7cc4f7",
										stopOpacity: "0.18"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "#7cc4f7",
										stopOpacity: "0"
									})
								]
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: areaPath,
								fill: "url(#graphGradV2)"
							}),
							selectedPoint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
								x1: selectedPoint.x,
								y1: "0",
								x2: selectedPoint.x,
								y2: "100",
								stroke: "#7cc4f7",
								strokeWidth: "0.9",
								vectorEffect: "non-scaling-stroke",
								opacity: "0.9",
								style: { transition: "x1 200ms ease, x2 200ms ease" }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: linePath,
								fill: "none",
								stroke: "#7cc4f7",
								strokeWidth: "1.8",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								vectorEffect: "non-scaling-stroke"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute left-0 right-[58px] top-0 pointer-events-none z-20",
						style: { height: "calc(100% - 18px)" },
						children: pathPoints.map((p, i) => {
							const isSelected = p === selectedPoint;
							const size = isSelected ? 9 : 7;
							const bw = isSelected ? 2.2 : 1.5;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute rounded-full",
								style: {
									left: `${p.x / 300 * 100}%`,
									top: `${p.y}%`,
									width: `${size}px`,
									height: `${size}px`,
									transform: "translate(-50%, -50%)",
									background: "hsl(var(--card))",
									border: `${bw}px solid #7cc4f7`
								}
							}, i);
						})
					}),
					selectedPoint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute z-30 rounded-[8px] border border-border bg-card shadow-md text-foreground w-[46px] overflow-visible pointer-events-auto",
						style: {
							left: `calc(${selectedPoint.x / 300 * 100}% + 6px)`,
							top: `${Math.min(120, Math.max(6, selectedPoint.y * 1.6 + 8))}px`,
							transition: "left 220ms cubic-bezier(0.22, 1, 0.36, 1), top 220ms cubic-bezier(0.22, 1, 0.36, 1)"
						},
						children: [
							isEditing && points.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: hideSelected,
								"aria-label": "Remove dot",
								className: "absolute -top-2 -right-2 z-40 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] font-black leading-none flex items-center justify-center shadow-md",
								children: "×"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-1.5 py-1.5 text-[11px] font-semibold leading-tight text-foreground text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: selectedDay,
									isEditing,
									onUpdate: (v) => onUpdatePoint(selectedOrigIdx, { day: v }),
									id: `insight-tooltip-date-${selectedOrigIdx}`
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-t border-border" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-1.5 py-1.5 text-[11px] font-semibold leading-tight text-foreground text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: formatNumber(selectedValue),
									isEditing,
									onUpdate: (v) => onUpdatePoint(selectedOrigIdx, { views: parseInputNumber(v) }),
									id: `insight-tooltip-value-${selectedOrigIdx}`
								})
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex justify-between pl-0 pr-[58px] mt-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[13px] font-medium text-muted-foreground/70 truncate capitalize",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: getDateLabel(postedAt, 0) || days[0],
						isEditing,
						id: "insight-x-label-start"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[13px] font-medium text-muted-foreground/70 truncate capitalize",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: getDateLabel(postedAt, safeData.length - 1) || days[days.length - 1],
						isEditing,
						id: "insight-x-label-end"
					})
				})]
			})
		]
	});
};
var ViewersTab = ({ ins, isEditing, onUpdate }) => {
	const reelEditScope = (0, import_react.useContext)(ReelEditScopeContext);
	const totalViewers = ins.views;
	const { newViewerPct: newViewerPct2, nonFollowersPct } = reelViewerTypes(reelEditScope, ins);
	const returningPct2 = Number((100 - newViewerPct2).toFixed(1));
	const followersPct = Number((100 - nonFollowersPct).toFixed(1));
	const texts = ins.viewerTexts ?? {};
	const txt = (key, fallback) => texts[key] ?? fallback;
	const setTxt = (key) => (v) => onUpdate({ viewerTexts: {
		...ins.viewerTexts ?? {},
		[key]: v
	} });
	const parsePct = (v) => {
		const n = parseFloat(v.replace(/[^0-9.]/g, ""));
		return isNaN(n) ? null : Math.max(0, Math.min(100, Number(n.toFixed(1))));
	};
	const renderSplit = (keyPrefix, leftLabel, leftPct, rightLabel, rightPct, field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-[13px] font-black text-foreground mb-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: `${leftPct}%`,
				isEditing,
				onUpdate: (v) => {
					const n = parsePct(v);
					if (n !== null) onUpdate({
						[field]: n,
						viewerTypesEdited: true
					});
				}
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: `${rightPct}%`,
				isEditing,
				onUpdate: (v) => {
					const n = parsePct(v);
					if (n !== null) onUpdate({
						[field]: Number((100 - n).toFixed(1)),
						viewerTypesEdited: true
					});
				}
			}) })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "w-full h-[10px] flex overflow-hidden bg-[#e5e7eb] dark:bg-[#2a2a2a]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full bg-[#00a1ff]",
				style: { width: `${leftPct}%` }
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-[12.5px] font-bold text-muted-foreground mt-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: txt(`${keyPrefix}Left`, leftLabel),
				isEditing,
				onUpdate: setTxt(`${keyPrefix}Left`)
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: txt(`${keyPrefix}Right`, rightLabel),
				isEditing,
				onUpdate: setTxt(`${keyPrefix}Right`)
			}) })]
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "!py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-foreground text-[15px] font-black",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: txt("totalTitle", "Total viewers"),
						isEditing,
						onUpdate: setTxt("totalTitle")
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/60" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-foreground text-[24px] font-black leading-tight mt-0.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
					val: formatNumber(totalViewers),
					isEditing,
					onUpdate: (v) => {
						const n = parseInputNumber(v);
						if (n > 0) onUpdate({ views: n });
					}
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 mb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-foreground text-[17px] font-black",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: txt("typesTitle", "Viewer types"),
						isEditing,
						onUpdate: setTxt("typesTitle")
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/60" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [renderSplit("newViewers", "New viewers", newViewerPct2, "Returning viewers", returningPct2, "newViewerPct"), renderSplit("followers", "Non-followers", nonFollowersPct, "Followers", followersPct, "nonFollowersPct")]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-2.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-foreground text-[17px] font-black",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
							val: "Gender",
							isEditing
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/60" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center mb-4 relative",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HalfDonutChart, { segments: [
						{
							value: ins.genderSplit.male,
							color: "#00a1ff"
						},
						{
							value: ins.genderSplit.female,
							color: "#5cc0ff"
						},
						{
							value: 100 - ins.genderSplit.male - ins.genderSplit.female,
							color: "#cfe7fb"
						}
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GenderRow, {
							color: "#00a1ff",
							label: "Male",
							pct: `${ins.genderSplit.male}%`,
							isEditing,
							onUpdate: (v) => {
								const num = parseFloat(v.replace(/[^0-9.]/g, ""));
								if (!isNaN(num)) onUpdate({ genderSplit: {
									...ins.genderSplit,
									male: num
								} });
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GenderRow, {
							color: "#5cc0ff",
							label: "Female",
							pct: `${ins.genderSplit.female}%`,
							isEditing,
							onUpdate: (v) => {
								const num = parseFloat(v.replace(/[^0-9.]/g, ""));
								if (!isNaN(num)) onUpdate({ genderSplit: {
									...ins.genderSplit,
									female: num
								} });
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GenderRow, {
							color: "#cfe7fb",
							label: "Other",
							pct: `${100 - ins.genderSplit.male - ins.genderSplit.female}%`,
							isEditing,
							showChevron: true
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-foreground text-[17px] font-black",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: "Age",
						isEditing
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/60" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-[18px]",
				children: ins.ageGroups.map((group, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
					label: group.range,
					value: group.percentage,
					isEditing,
					onUpdate: (v) => {
						const next = [...ins.ageGroups];
						next[i] = {
							...group,
							percentage: v
						};
						onUpdate({ ageGroups: next });
					},
					onLabelUpdate: (v) => {
						const next = [...ins.ageGroups];
						next[i] = {
							...group,
							range: v
						};
						onUpdate({ ageGroups: next });
					}
				}, i))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5 mb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-foreground text-[17px] font-black",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: "Locations",
						isEditing
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/60" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-[18px]",
				children: orderedAudienceRegions(ins.audienceRegions, reelEditScope).map(({ region, i }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetricBar, {
					countryPercentage: true,
					label: region.name,
					value: region.percentage,
					isEditing,
					onUpdate: (v) => {
						const next = [...ins.audienceRegions];
						next[i] = {
							...region,
							percentage: v
						};
						onUpdate({ audienceRegions: next });
					},
					onLabelUpdate: (v) => {
						const next = [...ins.audienceRegions];
						next[i] = {
							...region,
							name: v
						};
						onUpdate({ audienceRegions: next });
					}
				}, i))
			})]
		})
	] });
};
var EngagementTab = ({ ins, reel, isEditing, onUpdate }) => {
	const [muted, setMuted] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5 mb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-foreground text-[17px] font-black",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
					val: "Top words used in comments",
					isEditing,
					id: "top-words-heading"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/60" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground text-[13px] font-medium leading-snug",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
				val: "Top word insights are not ready yet. Please check back later.",
				isEditing,
				id: "top-words-desc"
			})
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-foreground text-[17px] font-black",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: ins.likesHeading ?? "Likes",
						isEditing,
						id: "likes-heading",
						onUpdate: (v) => onUpdate?.({ likesHeading: v })
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-muted-foreground/60" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-muted-foreground text-[13px] mt-2 mb-4 font-medium leading-snug",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: ins.likesTimePrefix ?? "Most viewers liked this video at",
						isEditing,
						id: "likes-time-prefix",
						onUpdate: (v) => onUpdate?.({ likesTimePrefix: v })
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: formatInsightMoment(ins.likesAtSec ?? 0),
						isEditing,
						id: "likes-at-sec",
						onUpdate: (v) => onUpdate?.({ likesAtSec: Math.max(0, Math.round(parseDuration(v) || 0)) })
					}),
					". ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: ins.likesDescription ?? "Check out the moment where most viewers liked your video.",
						isEditing,
						id: "likes-desc",
						onUpdate: (v) => onUpdate?.({ likesDescription: v })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "aspect-[16/9] w-full rounded-md overflow-hidden relative mb-4 bg-muted border border-border/70 group",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage, { isEditing }),
					reel.videoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						src: reel.videoUrl,
						className: "w-full h-full object-cover",
						autoPlay: true,
						loop: true,
						muted,
						playsInline: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setMuted(!muted),
						className: "absolute bottom-3 right-3 z-20 p-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity",
						children: muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-3.5 h-3.5 text-white" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-3.5 h-3.5 text-white" })
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: reel.thumbnail,
						alt: "Video preview",
						className: "w-full h-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 flex items-center justify-center pointer-events-none",
						children: !reel.videoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-12 h-12 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
								className: "w-5 h-5 text-white ml-0.5",
								fill: "currentColor"
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LikesScrubber, {
				isEditing,
				curve: ins.likesCurve,
				axisLabels: ins.likesAxis,
				footerLabels: ins.likesFooter,
				onCurveChange: (pcts) => onUpdate?.({ likesCurve: pcts }),
				onAxisChange: (labels) => onUpdate?.({ likesAxis: labels }),
				onFooterChange: (labels) => onUpdate?.({ likesFooter: labels })
			})
		]
	})] });
};
var InspirationTab = ({ ins, reel, isEditing }) => {
	const [subTab, setSubTab] = (0, import_react.useState)("trending");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "  !pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-foreground text-[18.5px] font-black tracking-tight",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: "Creation Inspiration",
						isEditing
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-muted-foreground text-[13.5px] mt-0.5 font-bold",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
						val: "Discover your next big idea!",
						isEditing
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2.5 mb-6 overflow-x-auto scrollbar-hide",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTab, {
						label: "Trending posts",
						active: subTab === "trending",
						onClick: () => setSubTab("trending"),
						isEditing
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTab, {
						label: "Similar posts",
						active: subTab === "similar",
						onClick: () => setSubTab("similar"),
						isEditing
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubTab, {
						label: "Followers viewed",
						active: subTab === "followers",
						onClick: () => setSubTab("followers"),
						isEditing
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground text-[13.5px] mb-6 font-bold leading-snug",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
					val: "Post videos like these for possible virality.",
					isEditing
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-[22px]",
				children: [
					{
						caption: "Please, I need to reach this beautiful girl 😭❤️ #JIMIN #PARKJIMIN #BTS",
						likes: 88e5,
						user: "Emiliajjk",
						thumb: "https://picsum.photos/seed/tt1/200/280",
						dp: "https://i.pravatar.cc/40?img=47"
					},
					{
						caption: "#fyp",
						likes: 46e5,
						user: "游戏",
						thumb: "https://picsum.photos/seed/tt2/200/280",
						dp: "https://i.pravatar.cc/40?img=15"
					},
					{
						caption: "Coconut Waraaah 🥥🌴 . . . Small slim girl did the unbelievable 😯 #funnytik...",
						likes: 12e5,
						user: "Nonsito",
						thumb: "https://picsum.photos/seed/tt3/200/280",
						dp: "https://i.pravatar.cc/40?img=33"
					},
					{
						caption: "Social experiment part 1 #fyp",
						likes: 18e5,
						user: "Eaglet concept",
						thumb: "https://picsum.photos/seed/tt4/200/280",
						dp: "https://i.pravatar.cc/40?img=12"
					},
					{
						caption: "#LIVEIncentiveProgram#LIVEFEST2026#MakeLIVEcount#Paidpartnership",
						likes: 371300,
						user: "onlyclipsc87",
						thumb: "https://picsum.photos/seed/tt5/200/280",
						dp: "https://i.pravatar.cc/40?img=22"
					},
					{
						caption: "دعاء يوم عرفه #عرفه #يوم_عرفة 💗 #دعاء_مستجاب_باذن_الله #اللهم_امين_يارب",
						likes: 17e5,
						user: "فرح الرشيدي",
						thumb: "https://picsum.photos/seed/tt6/200/280",
						dp: "https://i.pravatar.cc/40?img=68"
					}
				].map((item, idx) => {
					const num = idx + 1;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-6 h-6 rounded-full bg-[#fcd535] flex items-center justify-center text-[11.5px] font-black text-black absolute -left-2.5 -top-1.5 z-10 border-[3px] border-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
									val: num,
									isEditing
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-[72px] h-[96px] rounded-xl bg-muted overflow-hidden ml-2 border border-border relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: item.thumb,
									alt: "",
									className: "w-full h-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage, { isEditing })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-w-0 pt-0.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-foreground text-[14.5px] font-bold leading-[1.3] line-clamp-2 mb-1.5 pr-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
										val: item.caption,
										isEditing
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 mt-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
										className: "w-3.5 h-3.5 text-muted-foreground/30",
										strokeWidth: 2.5
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground text-[12px] font-black",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
											val: formatNumber(item.likes),
											isEditing
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 mt-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "w-5 h-5 rounded-full bg-muted overflow-hidden border border-border relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: item.dp,
											alt: "",
											className: "w-full h-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableImage, { isEditing })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground text-[12px] font-black",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
											val: item.user,
											isEditing
										})
									})]
								})
							]
						})]
					}, num);
				})
			})
		]
	}) });
};
var SubTab = ({ label, active, onClick, isEditing }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
	onClick,
	className: `whitespace-nowrap px-4 py-2 rounded-lg text-[13px] font-black transition-all ${active ? "bg-foreground text-background" : "bg-muted text-muted-foreground border border-border"}`,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditableVal, {
		val: label,
		isEditing
	})
});
//#endregion
export { InsightsPanel as default };
