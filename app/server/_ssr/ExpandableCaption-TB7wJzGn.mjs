import { r as __toESM } from "../_runtime.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ExpandableCaption-TB7wJzGn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* TikTok-style caption: 2 lines with inline "...more"; tap expands smoothly
* to the full real caption with a "less" link, tap again collapses.
*/
var MORE = "...more";
var ExpandableCaption = ({ text, className = "" }) => {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [short, setShort] = (0, import_react.useState)(null);
	const [height, setHeight] = (0, import_react.useState)(void 0);
	const wrapRef = (0, import_react.useRef)(null);
	const measureRef = (0, import_react.useRef)(null);
	const fullRef = (0, import_react.useRef)(null);
	const shortRef = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const m = measureRef.current;
		if (!m || !text) {
			setShort(null);
			return;
		}
		const maxH = (parseFloat(getComputedStyle(m).lineHeight) || 20) * 2 + 1;
		m.textContent = text;
		if (m.scrollHeight <= maxH) {
			setShort(null);
			return;
		}
		let lo = 0, hi = text.length;
		while (lo < hi) {
			const mid = Math.ceil((lo + hi) / 2);
			m.textContent = text.slice(0, mid).trimEnd() + " ...more";
			if (m.scrollHeight <= maxH) lo = mid;
			else hi = mid - 1;
		}
		setShort(text.slice(0, lo).trimEnd());
	}, [text]);
	(0, import_react.useLayoutEffect)(() => {
		const target = expanded ? fullRef.current : shortRef.current;
		if (target) setHeight(target.scrollHeight);
	}, [
		expanded,
		short,
		text
	]);
	if (!text) return null;
	const toggle = (e) => {
		if (short === null) return;
		e.stopPropagation();
		setExpanded((v) => !v);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative ${className}`,
		onClick: toggle,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			ref: measureRef,
			"aria-hidden": true,
			className: "invisible absolute inset-x-0 top-0 text-[14px] leading-[1.4] whitespace-pre-line break-words"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			ref: wrapRef,
			className: "overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
			style: { height },
			children: expanded || short === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: fullRef,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-white text-[14px] leading-[1.4] drop-shadow-lg whitespace-pre-line break-words",
					children: text
				}), short !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-right text-white/80 text-[14px] font-semibold leading-[1.4] drop-shadow-lg pt-0.5",
					children: "less"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				ref: shortRef,
				className: "text-white text-[14px] leading-[1.4] drop-shadow-lg whitespace-pre-line break-words",
				children: [
					short,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-white/80",
						children: MORE
					})
				]
			})
		})]
	});
};
//#endregion
export { ExpandableCaption as t };
