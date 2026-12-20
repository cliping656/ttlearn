import { r as __toESM } from "../_runtime.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { H as BadgeCheck, c as Sparkles, d as Send, k as FingerprintPattern, l as Shield, o as Timer, x as MessageCircle } from "../_libs/lucide-react.mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as getDeviceId, t as checkAccessKey } from "./accessKeys.functions-DO7kP7Ek.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/key-login-YIuQOk9-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KeyLogin = () => {
	const [keyCode, setKeyCode] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [focused, setFocused] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (localStorage.getItem("access_key")) navigate({ to: "/" });
	}, []);
	const handleLogin = async (e) => {
		e.preventDefault();
		if (!keyCode.trim()) return;
		setLoading(true);
		try {
			let res;
			for (let attempt = 0; attempt < 3; attempt++) try {
				res = await checkAccessKey({ data: {
					key: keyCode.trim(),
					device_id: getDeviceId(),
					login: true
				} });
				break;
			} catch (netErr) {
				if (attempt === 2) throw netErr;
				await new Promise((r) => setTimeout(r, 700 * (attempt + 1)));
			}
			if (!res) throw new Error("network");
			if (!res.valid) {
				toast.error(res.reason);
				return;
			}
			localStorage.setItem("access_key", JSON.stringify({
				key_id: res.key_id,
				label: res.label,
				expires_at: res.expires_at,
				is_admin: res.is_admin
			}));
			toast.success("Access granted!");
		} catch {
			toast.error("Server error, retry karein");
			return;
		} finally {
			setLoading(false);
		}
		navigate({ to: "/" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen w-full bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden dark",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 overflow-hidden pointer-events-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-tiktok-cyan/5 rounded-full blur-[120px]" })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-[420px] bg-card/[0.03] backdrop-blur-2xl border border-border/50 rounded-[40px] p-10 shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center mb-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-primary blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-24 h-24 rounded-3xl bg-gradient-to-b from-foreground/10 to-foreground/5 border border-border/50 flex items-center justify-center shadow-inner overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FingerprintPattern, { className: "w-12 h-12 text-primary relative z-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan-line opacity-50" })]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center mb-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-bold text-foreground mb-2",
						children: "Reels Lab"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground/70 text-sm",
						children: "Enter your project access key to continue"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleLogin,
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: keyCode,
							onChange: (e) => setKeyCode(e.target.value),
							onFocus: () => setFocused(true),
							onBlur: () => setFocused(false),
							placeholder: "Enter access key...",
							className: "w-full bg-foreground/5 border border-border/50 rounded-2xl py-4 px-6 text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all text-center tracking-[0.2em] font-mono",
							disabled: loading,
							autoComplete: "off",
							autoFocus: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: `absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${focused ? "text-primary" : "text-muted-foreground/30"}` })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: loading || !keyCode.trim(),
						className: "w-full group relative overflow-hidden rounded-2xl py-4 bg-primary font-bold text-primary-foreground shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "relative z-10 flex items-center justify-center gap-2",
							children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }), "Verifying..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-5 h-5" }), "Verify Key"] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-primary-foreground/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "https://extipsinghtpro.store/",
					target: "_blank",
					rel: "noopener noreferrer",
					className: "mt-6 block rounded-2xl border border-primary/40 bg-primary/10 p-4 text-center transition-all hover:bg-primary/20 active:scale-[0.98]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-foreground",
							children: "Access key nahi hai?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Monthly & Lifetime plans dekhein aur website se kharidein"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), "View Plans — extipsinghtpro.store"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 grid grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
							icon: BadgeCheck,
							text: "Secure key-based authentication"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
							icon: Sparkles,
							text: "Device-locked access"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
							icon: Timer,
							text: "Time-limited keys supported"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Feature, {
							icon: MessageCircle,
							text: "Admin notified via Telegram"
						})
					]
				})
			]
		})]
	});
};
var Feature = ({ icon: Icon, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex items-start space-x-3",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-8 h-8 rounded-lg bg-foreground/5 flex items-center justify-center border border-border/50 flex-shrink-0 mt-0.5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-4 h-4 text-tiktok-cyan" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-[11px] font-medium text-muted-foreground/70 uppercase tracking-wider leading-5",
		children: text
	})]
});
var SplitComponent = KeyLogin;
//#endregion
export { SplitComponent as component };
