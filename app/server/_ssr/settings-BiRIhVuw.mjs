import { r as __toESM } from "../_runtime.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-yBW7KVpQ.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-C-ShwT2F.mjs";
import { t as Input } from "./input-Ba5o8gVU.mjs";
import { M as EyeOff, W as ArrowLeft, a as Trash2, d as Send, h as RefreshCw, j as Eye, p as Save } from "../_libs/lucide-react.mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as supabase } from "./client-BGum70s0.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AdminGuard } from "./AdminGuard-DibjwPx6.mjs";
import { t as Label$1 } from "../_libs/radix-ui__react-label.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-BiRIhVuw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label$1, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Label$1.displayName;
var Card = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("rounded-lg border bg-card text-card-foreground shadow-sm", className),
	...props
}));
Card.displayName = "Card";
var CardHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("flex flex-col space-y-1.5 p-6", className),
	...props
}));
CardHeader.displayName = "CardHeader";
var CardTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
	ref,
	className: cn("text-2xl font-semibold leading-none tracking-tight", className),
	...props
}));
CardTitle.displayName = "CardTitle";
var CardDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
CardDescription.displayName = "CardDescription";
var CardContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("p-6 pt-0", className),
	...props
}));
CardContent.displayName = "CardContent";
var CardFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	className: cn("flex items-center p-6 pt-0", className),
	...props
}));
CardFooter.displayName = "CardFooter";
var FIELDS = [
	{
		key: "RAPIDAPI_KEY",
		label: "RapidAPI Keys",
		placeholder: "key1\nkey2\nkey3",
		hint: "Add multiple keys (one per line or comma-separated). App auto-rotates when one runs out.",
		multiline: true
	},
	{
		key: "RAPIDAPI_HOST",
		label: "RapidAPI Host",
		placeholder: "tiktok-scraper7.p.rapidapi.com",
		hint: "Defaults to tiktok-scraper7.p.rapidapi.com"
	},
	{
		key: "TELEGRAM_BOT_TOKEN",
		label: "Telegram Bot Token",
		placeholder: "123456:ABC-...",
		hint: "From @BotFather"
	},
	{
		key: "TELEGRAM_CHAT_ID",
		label: "Telegram Chat IDs",
		placeholder: "123456789,987654321",
		hint: "Comma-separated admin chat IDs"
	}
];
var AdminSettings = () => {
	const navigate = useNavigate();
	const [auth, setAuth] = (0, import_react.useState)(null);
	const [config, setConfig] = (0, import_react.useState)({});
	const [values, setValues] = (0, import_react.useState)({});
	const [show, setShow] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [testing, setTesting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("access_key");
		const device_id = localStorage.getItem("device_id") || "";
		if (!saved) {
			navigate({ to: "/key-login" });
			return;
		}
		const parsed = JSON.parse(saved);
		if (!parsed.is_admin) {
			toast.error("Admin access required");
			navigate({ to: "/" });
			return;
		}
		setAuth({
			key_id: parsed.key_id,
			device_id
		});
	}, [navigate]);
	const load = async (a = auth) => {
		if (!a) return;
		setLoading(true);
		const { data, error } = await supabase.functions.invoke("app-config", { body: {
			...a,
			action: "get"
		} });
		if (error || data?.error) toast.error(data?.error || "Failed to load");
		else setConfig(data.config);
		setLoading(false);
	};
	(0, import_react.useEffect)(() => {
		if (auth) load(auth);
	}, [auth]);
	const save = async () => {
		if (!auth) return;
		const toSave = {};
		for (const [k, v] of Object.entries(values)) if (v.trim()) toSave[k] = v.trim();
		if (Object.keys(toSave).length === 0) {
			toast.error("Nothing to save");
			return;
		}
		setSaving(true);
		const { data, error } = await supabase.functions.invoke("app-config", { body: {
			...auth,
			action: "save",
			values: toSave
		} });
		setSaving(false);
		if (error || data?.error) {
			toast.error(data?.error || "Save failed");
			return;
		}
		toast.success(`Saved: ${data.saved.join(", ")}`);
		setValues({});
		load();
	};
	const clearOne = async (key) => {
		if (!auth) return;
		const { data, error } = await supabase.functions.invoke("app-config", { body: {
			...auth,
			action: "clear",
			key
		} });
		if (error || data?.error) {
			toast.error(data?.error || "Failed");
			return;
		}
		toast.success(`Cleared ${key}`);
		load();
	};
	const testTelegram = async () => {
		setTesting(true);
		const { data, error } = await supabase.functions.invoke("telegram-verify", { body: { text: "✅ Test from Admin Settings" } });
		setTesting(false);
		if (error || !data?.ok) toast.error(data?.error?.description || "Telegram test failed");
		else toast.success("Telegram message sent!");
	};
	if (!auth) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background text-foreground p-4 pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-2xl mx-auto space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 mb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							onClick: () => navigate({ to: "/" }),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-xl font-bold",
							children: "Admin Settings"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "ml-auto",
							onClick: () => load(),
							disabled: loading,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${loading ? "animate-spin" : ""}` })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Update API keys without redeploying. Saved values override the default secrets and take effect immediately."
				}),
				FIELDS.map((f) => {
					const info = config[f.key];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-4 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "font-semibold",
									children: f.label
								}), info && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-xs px-2 py-0.5 rounded-full ${info.source === "db" ? "bg-primary/20 text-primary" : info.source === "env" ? "bg-muted text-muted-foreground" : "bg-destructive/20 text-destructive"}`,
									children: info.source === "db" ? "Custom" : info.source === "env" ? "Default" : "Not set"
								})]
							}),
							info?.configured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground font-mono",
								children: ["Current: ", info.masked]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [f.multiline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										placeholder: f.placeholder,
										value: values[f.key] || "",
										onChange: (e) => setValues({
											...values,
											[f.key]: e.target.value
										}),
										maxLength: 5e3,
										rows: 4,
										className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono",
										style: { WebkitTextSecurity: show[f.key] ? "none" : "disc" }
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: show[f.key] ? "text" : "password",
										placeholder: f.placeholder,
										value: values[f.key] || "",
										onChange: (e) => setValues({
											...values,
											[f.key]: e.target.value
										}),
										maxLength: 1e3,
										className: "pr-10"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShow({
											...show,
											[f.key]: !show[f.key]
										}),
										className: "absolute right-2 top-2 text-muted-foreground",
										"aria-label": "toggle visibility",
										children: show[f.key] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
									})]
								}), info?.source === "db" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "icon",
									onClick: () => clearOne(f.key),
									title: "Reset to default",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: f.hint
							})
						]
					}, f.key);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 sticky bottom-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: save,
						disabled: saving,
						className: "flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4 mr-2" }), saving ? "Saving..." : "Save Changes"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: testTelegram,
						disabled: testing,
						variant: "outline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4 mr-2" }), "Test Telegram"]
					})]
				})
			]
		})
	});
};
function AdminSettingsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminSettings, {}) });
}
//#endregion
export { AdminSettingsPage as component };
