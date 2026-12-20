import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ShareIcon-D1KJ4HOu.js
var import_jsx_runtime = require_jsx_runtime();
/**
* TikTok-style comment icon: filled speech bubble with 3 dots cut out.
*/
var CommentIcon = ({ className = "", variant, invert }) => {
	const resolved = variant ?? (invert ? "white" : "muted");
	const fill = resolved === "white" ? "#ffffff" : "#a3a3a3";
	const dotColor = resolved === "white" ? "rgba(0,0,0,0.85)" : "hsl(var(--card))";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		xmlns: "http://www.w3.org/2000/svg",
		className,
		style: { filter: resolved === "white" ? "drop-shadow(0 1px 2px rgba(0,0,0,0.35))" : void 0 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M16 4C8.27 4 2 9.37 2 16c0 3.6 1.86 6.83 4.8 9.02L5.5 29l5.4-2.6c1.6.4 3.3.6 5.1.6 7.73 0 14-5.37 14-12S23.73 4 16 4z",
				fill
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "10.5",
				cy: "15.5",
				r: "1.6",
				fill: dotColor
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "15.5",
				r: "1.6",
				fill: dotColor
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "21.5",
				cy: "15.5",
				r: "1.6",
				fill: dotColor
			})
		]
	});
};
var share_icon_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABj0lEQVR4AYyRzSuEURTGf+cdDAkbif9BKWVlQSnls8gsfFvZ2VBslLKk2IidKVvJOxQrVtjI0v/hK9/N9VwT844ZzZzO855zz73Pc+55b0ARc2COzkr+saICkBC5btSRqCukUYLAswSYgveko6f2r0gJAkFMpAqhFyp2HIM1yn89TyAzc0/cd3MMNUCsFVy5GHFhGGwjKpIjoDnVKVEP8VHUDdJn4E5EaiNjGsdNgK39iPwKOLqr4a3fzypSEhgTmoWYEHGTCDPApr/lt0Cmc1U32AHQJxRzidg4lK8HfmZ4aVTXlWKsyL5ovELwFOid9TRlq2AtlGaefA+2a4QLEnhtAjdCxtIKL8KT8CDoIB4fyn/8UUnSkxWRQNClxD/RneKtsCUs6XpzYP5nTQLXgvdnfUIjNa/47RJgQNkVBLN6gTZtLgrbxuGeEYbweaF9729g50ZqmohJIH2kYocI+8apDkV2s+m70hsj9M2UZj0wjrezy0JZ7FPVSyPVrpjnukFeLadgHD2KvJxTjCy+AAAA//8uVYE6AAAABklEQVQDAIeMZCFjO7n1AAAAAElFTkSuQmCC";
var ShareIcon = ({ className, style, variant = "white" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: share_icon_default,
		alt: "",
		className: `${variant === "dark" ? "[filter:brightness(0)]" : variant === "muted" ? "[filter:brightness(0)] opacity-40 dark:[filter:brightness(0)_invert(1)] dark:opacity-55" : "[filter:brightness(0)_invert(1)]"} ${className ?? ""}`,
		style: {
			objectFit: "contain",
			...style
		}
	});
};
//#endregion
export { ShareIcon as n, CommentIcon as t };
