import { r as __toESM } from "../_runtime.mjs";
import { n as formatDuration, t as cn } from "./utils-yBW7KVpQ.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-C-ShwT2F.mjs";
import { t as Input } from "./input-Ba5o8gVU.mjs";
import { c as validateBulkSettings, i as loadBulkSettings, r as formatCountryPercentage, t as applyBulkInsights } from "./bulkInsights-7_3Eh8-u.mjs";
import { R as ChevronRight, a as Trash2, d as Send, g as Plus, t as X, z as ChevronLeft } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/@radix-ui/react-switch+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/BulkInsightsPanel-DMWZOzB0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" })]
}));
Slider.displayName = Slider$1.displayName;
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-accent data-[state=open]:text-muted-foreground hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var sourceLabels = {
	forYouPage: "For You",
	following: "Following",
	profile: "Personal profile",
	search: "Search",
	sounds: "Sounds",
	hashtags: "Other"
};
function PercentControl({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "text-sm",
				htmlFor: `bulk-${label}`,
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: `bulk-${label}`,
					"aria-label": label,
					className: "w-20 text-right",
					type: "number",
					min: 0,
					max: 100,
					step: .01,
					value,
					onChange: (event) => onChange(Number(event.target.value))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground text-sm",
					children: "%"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
			"aria-label": `${label} percentage`,
			min: 0,
			max: 100,
			step: .1,
			value: [Math.min(100, Math.max(0, value))],
			onValueChange: (values) => onChange(values[0] ?? 0)
		})]
	});
}
function BulkInsightsPanel({ reels, onClose, onPush }) {
	const [draft, setDraft] = (0, import_react.useState)(() => {
		const saved = loadBulkSettings();
		return localStorage.getItem("bulk_insight_settings") ? saved : {
			...saved,
			enabled: true
		};
	});
	const [status, setStatus] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [page, setPage] = (0, import_react.useState)(0);
	const error = validateBulkSettings(draft);
	const deferredDraft = (0, import_react.useDeferredValue)(draft);
	const pageCount = Math.max(1, Math.ceil(reels.length / 20));
	const currentPage = Math.min(page, pageCount - 1);
	const previews = (0, import_react.useMemo)(() => {
		if (validateBulkSettings(deferredDraft)) return [];
		try {
			return applyBulkInsights(reels.slice(currentPage * 20, currentPage * 20 + 20), {
				...deferredDraft,
				enabled: true
			});
		} catch {
			return [];
		}
	}, [
		reels,
		deferredDraft,
		currentPage
	]);
	const hours = Math.floor(draft.secondsPer1000Views / 3600);
	const minutes = Math.floor(draft.secondsPer1000Views % 3600 / 60);
	const seconds = draft.secondsPer1000Views % 60;
	const update = (patch) => {
		setDraft((previous) => ({
			...previous,
			...patch
		}));
		setStatus("");
	};
	const trafficTotal = Object.values(draft.trafficSources).reduce((sum, value) => sum + value, 0);
	const countryTotal = draft.audienceRegions.reduce((sum, region) => sum + region.percentage, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => {
			if (!open && !saving) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "flex max-h-[92dvh] w-[calc(100%-1rem)] max-w-3xl flex-col gap-0 overflow-hidden rounded-lg p-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "border-b border-border p-5 pr-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Video settings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
						className: "mt-2",
						children: [
							"Custom estimates · ",
							reels.length,
							" videos"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						disabled: saving,
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-5 border-b border-border py-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold",
										children: "Watch metrics"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "bulk-play-auto",
											className: "text-sm",
											children: "Total play time · Auto (0h:50m:10s – 1h:50m:30s)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											id: "bulk-play-auto",
											checked: !draft.customTotalPlayTime,
											onCheckedChange: (auto) => update({ customTotalPlayTime: !auto })
										})]
									}),
									draft.customTotalPlayTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-3 text-sm",
										children: "Total play time per 1,000 views"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-3 gap-3",
										children: [
											{
												label: "Hours",
												value: hours,
												max: void 0,
												multiplier: 3600
											},
											{
												label: "Minutes",
												value: minutes,
												max: 59,
												multiplier: 60
											},
											{
												label: "Seconds",
												value: seconds,
												max: 59,
												multiplier: 1
											}
										].map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "text-xs text-muted-foreground",
											children: [part.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"aria-label": `Play time ${part.label.toLowerCase()}`,
												className: "mt-1 text-foreground",
												type: "number",
												min: 0,
												max: part.max,
												step: 1,
												value: part.value,
												onChange: (event) => {
													const next = Math.max(0, Math.min(part.max ?? 999999, Math.floor(Number(event.target.value))));
													update({ secondsPer1000Views: draft.secondsPer1000Views + (next - part.value) * part.multiplier });
												}
											})]
										}, part.label))
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-4 border-b border-border py-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-semibold",
									children: "Average watch time"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "bulk-average-auto",
											className: "text-sm",
											children: "Auto (5.1s – 15.1s)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											id: "bulk-average-auto",
											checked: draft.averageWatchSeconds === void 0,
											onCheckedChange: (auto) => update({ averageWatchSeconds: auto ? void 0 : 12 })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center justify-between gap-3 text-sm",
										children: ["Average watch time per video", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"aria-label": "Average watch time seconds",
												className: "w-24 text-right",
												type: "number",
												min: 0,
												step: .1,
												disabled: draft.averageWatchSeconds === void 0,
												placeholder: "Auto",
												value: draft.averageWatchSeconds ?? "",
												onChange: (event) => update({ averageWatchSeconds: Number(event.target.value) })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm text-muted-foreground",
												children: "s"
											})]
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-4 border-b border-border py-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold",
										children: "Watched full video"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "bulk-full-auto",
											className: "text-sm",
											children: "Auto (5.10% – 15.10%)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											id: "bulk-full-auto",
											checked: draft.watchedFullOverridePercent === void 0,
											onCheckedChange: (auto) => update({ watchedFullOverridePercent: auto ? void 0 : draft.watchedFullPercent })
										})]
									}),
									draft.watchedFullOverridePercent !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PercentControl, {
										label: "Watched full video percentage",
										value: draft.watchedFullOverridePercent,
										onChange: (value) => update({ watchedFullOverridePercent: value })
									}),
									draft.watchedFullOverridePercent === void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center justify-between gap-3 text-sm",
										children: ["Watched full video percentage", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"aria-label": "Watched full video percentage",
												className: "w-20 text-right",
												type: "number",
												disabled: true,
												placeholder: "Auto",
												value: ""
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground text-sm",
												children: "%"
											})]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-4 border-b border-border py-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold",
										children: "Traffic sources"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-sm ${Math.abs(trafficTotal - 100) < .01 ? "text-tiktok-success" : "text-destructive"}`,
										children: [Number(trafficTotal.toFixed(2)), " / 100%"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 gap-5 sm:grid-cols-2",
									children: Object.keys(sourceLabels).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PercentControl, {
										label: sourceLabels[key],
										value: draft.trafficSources[key],
										onChange: (value) => update({ trafficSources: {
											...draft.trafficSources,
											[key]: value
										} })
									}, key))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-3 border-b border-border py-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-semibold",
											children: "Audience locations"
										}), draft.customCountries && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-sm ${Math.abs(countryTotal - 100) < .01 ? "text-tiktok-success" : "text-destructive"}`,
											children: [formatCountryPercentage(countryTotal), " / 100%"]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "bulk-country-auto",
											className: "text-sm",
											children: "Auto (US / UK top, random countries)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											id: "bulk-country-auto",
											checked: !draft.customCountries,
											onCheckedChange: (auto) => update({ customCountries: !auto })
										})]
									}),
									!draft.customCountries && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center justify-between gap-3 text-sm",
										children: ["Top country minimum", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"aria-label": "Top country minimum percentage",
												className: "w-20 text-right",
												type: "number",
												min: 30,
												max: 90,
												step: .1,
												value: draft.topCountryMinPercent ?? 30,
												onChange: (event) => update({ topCountryMinPercent: Number(event.target.value) })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm text-muted-foreground",
												children: "%"
											})]
										})]
									}),
									draft.customCountries && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center justify-between gap-3 text-sm",
											children: ["Country variation (± points)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												"aria-label": "Country variation",
												className: "w-20",
												type: "number",
												min: 0,
												max: 4,
												step: .1,
												value: draft.countryVariation ?? 4,
												onChange: (event) => update({ countryVariation: Number(event.target.value) })
											})]
										}),
										draft.audienceRegions.map((region, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"aria-label": `Country ${index + 1}`,
													className: "min-w-0 flex-1",
													value: region.name,
													placeholder: "Country",
													onChange: (event) => update({ audienceRegions: draft.audienceRegions.map((item, i) => i === index ? {
														...item,
														name: event.target.value
													} : item) })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													"aria-label": `Country ${index + 1} percentage`,
													className: "w-20",
													type: "number",
													min: 0,
													max: 100,
													step: .1,
													value: formatCountryPercentage(region.percentage),
													onChange: (event) => update({ audienceRegions: draft.audienceRegions.map((item, i) => i === index ? {
														...item,
														percentage: Number(event.target.value)
													} : item) })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm text-muted-foreground",
													children: "%"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													variant: "ghost",
													size: "icon",
													"aria-label": `Remove country ${index + 1}`,
													title: "Remove country",
													onClick: () => update({ audienceRegions: draft.audienceRegions.filter((_, i) => i !== index) }),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
												})
											]
										}, index)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											size: "sm",
											onClick: () => update({ audienceRegions: [...draft.audienceRegions, {
												name: "",
												percentage: 0
											}] }),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add country"]
										})
									] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "py-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mb-3 font-semibold",
										children: "All videos · estimated values"
									}),
									reels.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "No fetched videos yet."
									}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Preview unavailable until percentages are valid."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full min-w-[440px] text-left text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
												className: "text-muted-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-medium",
														children: "Video"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-medium",
														children: "Views"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-medium",
														children: "Total play"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-medium",
														children: "Average"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-medium",
														children: "Full"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "pb-3 font-medium",
														children: "Countries"
													})
												] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: previews.map((reel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
												className: "border-t border-border",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "max-w-40 py-3 pr-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [reel.thumbnail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																loading: "lazy",
																decoding: "async",
																src: reel.thumbnail,
																alt: "",
																className: "h-12 w-9 shrink-0 rounded object-cover"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "max-w-28 truncate",
																	title: reel.title,
																	children: reel.title
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "mt-1 text-muted-foreground",
																	children: reel.duration
																})]
															})]
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "pr-2",
														children: reel.insights.views.toLocaleString()
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "pr-2 whitespace-nowrap",
														children: formatDuration(reel.insights.totalPlayTime)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "pr-2",
														children: [reel.insights.avgWatchTime, "s"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
														className: "pr-3",
														children: [reel.insights.watchedFull, "%"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
														className: "min-w-36 py-2",
														children: reel.insights.audienceRegions.map((region) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
															region.name,
															" ",
															formatCountryPercentage(region.percentage),
															"%"
														] }, region.name))
													})
												]
											}, reel.id)) })]
										})
									}),
									pageCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex items-center justify-end gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												title: "Previous videos",
												"aria-label": "Previous videos",
												disabled: currentPage === 0,
												onClick: () => setPage(currentPage - 1),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-muted-foreground",
												children: [
													currentPage + 1,
													" / ",
													pageCount
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon",
												title: "Next videos",
												"aria-label": "Next videos",
												disabled: currentPage + 1 >= pageCount,
												onClick: () => setPage(currentPage + 1),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
											})
										]
									})
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "space-y-3 border-t border-border bg-background p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "bulk-future",
								className: "text-sm",
								children: "Auto-apply to future clones"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								id: "bulk-future",
								disabled: saving,
								checked: draft.enabled,
								onCheckedChange: (enabled) => update({ enabled })
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-xs text-destructive",
							children: error
						}),
						status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "text-sm text-tiktok-success",
							children: status
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "w-full",
							disabled: Boolean(error) || saving,
							onClick: async () => {
								setSaving(true);
								try {
									await onPush(draft);
									setStatus(`Saved · applied to ${reels.length} videos`);
								} catch (error) {
									setStatus(error instanceof Error ? error.message : "Not saved. Please retry.");
								} finally {
									setSaving(false);
								}
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), saving ? "Applying…" : "Push to all videos"]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { BulkInsightsPanel as default };
