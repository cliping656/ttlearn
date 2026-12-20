import { r as __toESM } from "../_runtime.mjs";
import { i as parseInputNumber } from "./utils-yBW7KVpQ.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { A as Film, E as Image, p as Save, t as X, v as Music } from "../_libs/lucide-react.mjs";
import { t as formatNumber } from "./mockData-X9rU4ALW.mjs";
import { t as uploadToCloudinary } from "./cloudinary-Dj6pqrjT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/EditModal-imQZeULV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EditModal = ({ reel, onSave, onClose }) => {
	const [title, setTitle] = (0, import_react.useState)(reel.title);
	const [description, setDescription] = (0, import_react.useState)(reel.description);
	const [tags, setTags] = (0, import_react.useState)(reel.tags.join(", "));
	const [music, setMusic] = (0, import_react.useState)(reel.music);
	const [musicCover, setMusicCover] = (0, import_react.useState)(reel.musicCover || "");
	const [musicHidden, setMusicHidden] = (0, import_react.useState)(!!reel.musicHidden);
	const [createdAt, setCreatedAt] = (0, import_react.useState)(reel.createdAt);
	const [thumbnail, setThumbnail] = (0, import_react.useState)(reel.thumbnail);
	const [videoUrl, setVideoUrl] = (0, import_react.useState)(reel.videoUrl || "");
	const [views, setViews] = (0, import_react.useState)(formatNumber(reel.insights.views));
	const [likes, setLikes] = (0, import_react.useState)(formatNumber(reel.insights.likes));
	const [comments, setComments] = (0, import_react.useState)(formatNumber(reel.insights.comments));
	const [shares, setShares] = (0, import_react.useState)(formatNumber(reel.insights.shares));
	const [saves, setSaves] = (0, import_react.useState)(formatNumber(reel.insights.saves));
	const [uploading, setUploading] = (0, import_react.useState)(null);
	const [progress, setProgress] = (0, import_react.useState)(0);
	const handleThumbnailUpload = async (e) => {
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
	const handleVideoUpload = async (e) => {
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
	const handleMusicCoverUpload = async (e) => {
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
			createdAt,
			thumbnail,
			videoUrl: videoUrl || void 0,
			tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
			music,
			musicCover: musicCover || void 0,
			musicHidden,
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
		className: "fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm flex items-end justify-center",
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
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleSave,
						disabled: !!uploading,
						className: `flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-opacity ${uploading ? "bg-[#8a8b91] text-white cursor-not-allowed" : "bg-primary text-primary-foreground hover:opacity-90"}`,
						children: uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							"Processing... ",
							progress,
							"%"
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-4 h-4" }), "Save"] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						className: "p-2 hover:bg-secondary rounded-full transition-colors",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5 text-muted-foreground" })
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { label: "Media" }),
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
									uploading === "thumbnail" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "w-4 h-4" }),
									"Change Thumbnail",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleThumbnailUpload,
										className: "hidden"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: `flex items-center gap-1.5 text-primary text-[13px] font-semibold cursor-pointer ${uploading ? "opacity-50 pointer-events-none" : ""}`,
								children: [
									uploading === "video" ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Film, { className: "w-4 h-4" }),
									videoUrl ? "Change Video" : "Upload Video",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "video/*",
										onChange: handleVideoUpload,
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { label: "Content" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
						label: "Title",
						value: title,
						onChange: setTitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextareaField, {
						label: "Description",
						value: description,
						onChange: setDescription
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
						label: "Tags (comma separated)",
						value: tags,
						onChange: setTags
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-4 h-4" }),
									" ",
									musicCover ? "Change Music Cover" : "Upload Music Cover",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleMusicCoverUpload,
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
						}), "Hide music from video"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputField, {
						label: "Date (YYYY-MM-DD)",
						value: createdAt,
						onChange: setCreatedAt,
						type: "date"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { label: "Insights" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								label: "Views",
								value: views,
								onChange: setViews
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								label: "Likes",
								value: likes,
								onChange: setLikes
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								label: "Comments",
								value: comments,
								onChange: setComments
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
								label: "Shares",
								value: shares,
								onChange: setShares
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumberField, {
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
var SectionLabel = ({ label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-center gap-2 pt-2",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs text-primary font-semibold uppercase tracking-wider",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })
	]
});
var InputField = ({ label, value, onChange, type = "text" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
	className: "text-xs text-muted-foreground font-medium mb-1 block",
	children: label
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
	type,
	value,
	onChange: (e) => onChange(e.target.value),
	className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none transition-colors"
})] });
var TextareaField = ({ label, value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
	className: "text-xs text-muted-foreground font-medium mb-1 block",
	children: label
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
	value,
	onChange: (e) => onChange(e.target.value),
	rows: 3,
	className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none transition-colors resize-none"
})] });
var NumberField = ({ label, value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
	className: "text-xs text-muted-foreground font-medium mb-1 block",
	children: label
}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
	type: "text",
	value,
	onChange: (e) => onChange(e.target.value),
	className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none transition-colors"
})] });
//#endregion
export { EditModal as default };
