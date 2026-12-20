import { r as __toESM } from "../_runtime.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-yBW7KVpQ.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { t as isApifyMediaUrl } from "./videoUrls-DuDGlYIc.mjs";
import { _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as numberType, c as unionType, i as literalType, n as discriminatedUnionType, o as objectType, r as enumType, s as stringType, t as booleanType } from "../_libs/zod.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as notifyAdmins, t as esc } from "./telegramNotify.server-BRhgsJiU.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as z } from "../_libs/next-themes.mjs";
import { a as ToastProvider$1, i as ToastDescription$1, n as ToastAction$1, o as ToastTitle$1, r as ToastClose$1, s as ToastViewport$1, t as Toast$1 } from "../_libs/@radix-ui/react-toast+[...].mjs";
import { createHash, randomBytes, timingSafeEqual } from "crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CrobTARi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DXi2KZgm.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var Toaster$2 = ({ ...props }) => {
	const { theme = "system" } = z();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		theme,
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var TOAST_LIMIT = 1;
var TOAST_REMOVE_DELAY = 1e6;
var count = 0;
function genId() {
	count = (count + 1) % Number.MAX_SAFE_INTEGER;
	return count.toString();
}
var toastTimeouts = /* @__PURE__ */ new Map();
var addToRemoveQueue = (toastId) => {
	if (toastTimeouts.has(toastId)) return;
	const timeout = setTimeout(() => {
		toastTimeouts.delete(toastId);
		dispatch({
			type: "REMOVE_TOAST",
			toastId
		});
	}, TOAST_REMOVE_DELAY);
	toastTimeouts.set(toastId, timeout);
};
var reducer = (state, action) => {
	switch (action.type) {
		case "ADD_TOAST": return {
			...state,
			toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT)
		};
		case "UPDATE_TOAST": return {
			...state,
			toasts: state.toasts.map((t) => t.id === action.toast.id ? {
				...t,
				...action.toast
			} : t)
		};
		case "DISMISS_TOAST": {
			const { toastId } = action;
			if (toastId) addToRemoveQueue(toastId);
			else state.toasts.forEach((toast) => {
				addToRemoveQueue(toast.id);
			});
			return {
				...state,
				toasts: state.toasts.map((t) => t.id === toastId || toastId === void 0 ? {
					...t,
					open: false
				} : t)
			};
		}
		case "REMOVE_TOAST":
			if (action.toastId === void 0) return {
				...state,
				toasts: []
			};
			return {
				...state,
				toasts: state.toasts.filter((t) => t.id !== action.toastId)
			};
	}
};
var listeners = [];
var memoryState = { toasts: [] };
function dispatch(action) {
	memoryState = reducer(memoryState, action);
	listeners.forEach((listener) => {
		listener(memoryState);
	});
}
function toast$1({ ...props }) {
	const id = genId();
	const update = (props) => dispatch({
		type: "UPDATE_TOAST",
		toast: {
			...props,
			id
		}
	});
	const dismiss = () => dispatch({
		type: "DISMISS_TOAST",
		toastId: id
	});
	dispatch({
		type: "ADD_TOAST",
		toast: {
			...props,
			id,
			open: true,
			onOpenChange: (open) => {
				if (!open) dismiss();
			}
		}
	});
	return {
		id,
		dismiss,
		update
	};
}
function useToast() {
	const [state, setState] = import_react.useState(memoryState);
	import_react.useEffect(() => {
		listeners.push(setState);
		return () => {
			const index = listeners.indexOf(setState);
			if (index > -1) listeners.splice(index, 1);
		};
	}, [state]);
	return {
		...state,
		toast: toast$1,
		dismiss: (toastId) => dispatch({
			type: "DISMISS_TOAST",
			toastId
		})
	};
}
var ToastProvider = ToastProvider$1;
var ToastViewport = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastViewport$1, {
	ref,
	className: cn("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", className),
	...props
}));
ToastViewport.displayName = ToastViewport$1.displayName;
var toastVariants = cva("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
	variants: { variant: {
		default: "border bg-background text-foreground",
		destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
	} },
	defaultVariants: { variant: "default" }
});
var Toast = import_react.forwardRef(({ className, variant, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toast$1, {
		ref,
		className: cn(toastVariants({ variant }), className),
		...props
	});
});
Toast.displayName = Toast$1.displayName;
var ToastAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastAction$1, {
	ref,
	className: cn("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", className),
	...props
}));
ToastAction.displayName = ToastAction$1.displayName;
var ToastClose = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastClose$1, {
	ref,
	className: cn("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", className),
	"toast-close": "",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
}));
ToastClose.displayName = ToastClose$1.displayName;
var ToastTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastTitle$1, {
	ref,
	className: cn("text-sm font-semibold", className),
	...props
}));
ToastTitle.displayName = ToastTitle$1.displayName;
var ToastDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastDescription$1, {
	ref,
	className: cn("text-sm opacity-90", className),
	...props
}));
ToastDescription.displayName = ToastDescription$1.displayName;
function Toaster$1() {
	const { toasts } = useToast();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToastProvider, { children: [toasts.map(function({ id, title, description, action, ...props }) {
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Toast, {
			...props,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-1",
					children: [title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastTitle, { children: title }), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastDescription, { children: description })]
				}),
				action,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastClose, {})
			]
		}, id);
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastViewport, {})] });
}
var themeInit = `(function(){try{var t=localStorage.getItem("theme")||"dark";document.documentElement.classList.toggle("dark",t==="dark");if(!localStorage.getItem("theme"))localStorage.setItem("theme","dark");}catch(e){document.documentElement.classList.add("dark");}})();`;
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$8 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover"
			},
			{
				name: "theme-color",
				content: "#000000"
			},
			{
				name: "mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "TikTok"
			},
			{ title: "Reels Lab" },
			{
				name: "description",
				content: "Reels Lab is a workspace for cloning public short-video feeds, editing reel details, and exploring watch-time and audience insights."
			},
			{
				property: "og:title",
				content: "Reels Lab"
			},
			{
				property: "og:description",
				content: "Clone public short-video feeds, edit reel details, and explore watch-time, retention and audience insights."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/icons/apple-touch-icon.png"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: themeInit } })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$8.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$2, {})
		]
	});
}
var $$splitComponentImporter$3 = () => import("./routes-F0eYzz-9.mjs");
var Route$7 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Videos & Insights — Reels Lab" },
		{
			name: "description",
			content: "Browse cloned short videos, edit reel details, and review watch-time, retention and audience insights in one workspace."
		},
		{
			property: "og:title",
			content: "Videos & Insights — Reels Lab"
		},
		{
			property: "og:description",
			content: "Your cloned short videos with editable details and per-reel watch-time, retention and audience breakdowns."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./key-login-YIuQOk9-.mjs");
var Route$6 = createFileRoute("/key-login")({
	head: () => ({ meta: [
		{ title: "Project Access — Reels Lab" },
		{
			name: "description",
			content: "Sign in to Reels Lab with a project access key."
		},
		{
			property: "og:title",
			content: "Project Access — Reels Lab"
		},
		{
			property: "og:description",
			content: "Enter your project access key to open the Reels Lab workspace."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./settings-BiRIhVuw.mjs");
var Route$5 = createFileRoute("/admin/settings")({
	head: () => ({ meta: [
		{ title: "Admin Settings — Reels Lab" },
		{
			name: "description",
			content: "Manage Reels Lab access keys, project settings and notifications."
		},
		{
			property: "og:title",
			content: "Admin Settings — Reels Lab"
		},
		{
			property: "og:description",
			content: "Access key management and project settings for the Reels Lab workspace."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./telegram-test-Bktn-sda.mjs");
var Route$4 = createFileRoute("/admin/telegram-test")({
	head: () => ({ meta: [
		{ title: "Telegram Notifications — Reels Lab" },
		{
			name: "description",
			content: "Check administrator notifications for Reels Lab access keys and logins."
		},
		{
			property: "og:title",
			content: "Telegram Notifications — Reels Lab"
		},
		{
			property: "og:description",
			content: "Verify that key creation, revocation and login alerts reach project administrators."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route$3 = createFileRoute("/api/public/apify-media")({ server: { handlers: { GET: async ({ request }) => {
	const requestUrl = new URL(request.url);
	const parsed = stringType().url().max(2048).safeParse(requestUrl.searchParams.get("src"));
	const source = parsed.success ? parsed.data : "";
	if (!isApifyMediaUrl(source)) return new Response("Invalid video URL", { status: 400 });
	const apiKey = process.env.APIFY_API_KEY;
	if (!apiKey) return new Response("Video service is not configured", { status: 503 });
	const upstreamUrl = new URL(source);
	upstreamUrl.searchParams.delete("token");
	const headers = new Headers({ Authorization: `Bearer ${apiKey}` });
	const range = request.headers.get("range");
	if (range) headers.set("Range", range);
	const upstream = await fetch(upstreamUrl, {
		headers,
		redirect: "error"
	});
	if (!upstream.ok || !upstream.body) return new Response("Video could not be loaded", { status: upstream.status || 502 });
	const responseHeaders = new Headers();
	for (const name of [
		"accept-ranges",
		"content-length",
		"content-range",
		"content-type",
		"etag",
		"last-modified"
	]) {
		const value = upstream.headers.get(name);
		if (value) responseHeaders.set(name, value);
	}
	responseHeaders.set("Cache-Control", "public, max-age=3600");
	responseHeaders.set("Cross-Origin-Resource-Policy", "same-origin");
	responseHeaders.set("X-Content-Type-Options", "nosniff");
	if (!responseHeaders.has("accept-ranges")) responseHeaders.set("Accept-Ranges", "bytes");
	return new Response(upstream.body, {
		status: upstream.status,
		headers: responseHeaders
	});
} } } });
var requestSchema = discriminatedUnionType("action", [objectType({
	action: literalType("gen"),
	name: stringType().regex(/^[\w.-]{1,40}$/),
	days: numberType().int().min(1).max(3650).nullable()
}), objectType({
	action: literalType("revoke"),
	key_code: stringType().regex(/^TT-[0-9A-F]{12,32}$/)
})]);
function secretMatches$1(received, expected) {
	if (!received) return false;
	const left = Buffer.from(received);
	const right = Buffer.from(expected);
	return left.length === right.length && timingSafeEqual(left, right);
}
var Route$2 = createFileRoute("/api/public/bot/tiktok-admin")({ server: { handlers: { POST: async ({ request }) => {
	const secret = process.env["BOT_INTERNAL_SECRET"];
	if (!secret) return Response.json({ error: "not configured" }, { status: 503 });
	if (!secretMatches$1(request.headers.get("x-bot-internal-secret"), secret)) return Response.json({ error: "unauthorized" }, { status: 401 });
	let body;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "bad json" }, { status: 400 });
	}
	const parsed = requestSchema.safeParse(body);
	if (!parsed.success) return Response.json({ error: "invalid request" }, { status: 400 });
	const { supabaseAdmin } = await import("./client.server-7gDHDaJZ.mjs");
	if (parsed.data.action === "gen") {
		const { name, days } = parsed.data;
		const keyCode = `TT-${randomBytes(10).toString("hex").toUpperCase()}`;
		const expiresAt = days === null ? null : new Date(Date.now() + days * 864e5).toISOString();
		const { error } = await supabaseAdmin.from("access_keys").insert({
			key_code: keyCode,
			label: name,
			is_active: true,
			is_admin: false,
			expires_at: expiresAt
		});
		if (error) return Response.json({ error: "key creation failed" }, { status: 500 });
		return Response.json({
			key_code: keyCode,
			expires_at: expiresAt
		});
	}
	const { data, error } = await supabaseAdmin.from("access_keys").update({ is_active: false }).eq("key_code", parsed.data.key_code).select("key_code");
	if (error) return Response.json({ error: "revoke failed" }, { status: 500 });
	if (!data || data.length === 0) return Response.json({ error: "key not found" }, { status: 404 });
	return Response.json({ revoked: true });
} } } });
var tiktokOrderSchema = objectType({
	product: literalType("tiktok").default("tiktok"),
	order_id: stringType().uuid(),
	plan_id: enumType([
		"day",
		"week",
		"month",
		"lifetime"
	]),
	telegram_chat_id: stringType().regex(/^-?\d{1,20}$/)
});
var tiktokKeyResponseSchema = objectType({
	product: literalType("tiktok"),
	key_code: stringType().regex(/^TT-[0-9A-F]{20}$/),
	expires_at: stringType().datetime({ offset: true }).nullable(),
	reused: booleanType()
});
function secretMatches(received, expected) {
	if (!received) return false;
	const left = Buffer.from(received);
	const right = Buffer.from(expected);
	return left.length === right.length && timingSafeEqual(left, right);
}
var Route$1 = createFileRoute("/api/public/bot/tiktok-key")({ server: { handlers: { POST: async ({ request }) => {
	const secret = process.env["BOT_INTERNAL_SECRET"];
	if (!secret) return Response.json({ error: "not configured" }, { status: 503 });
	if (!secretMatches(request.headers.get("x-bot-internal-secret"), secret)) return Response.json({ error: "unauthorized" }, { status: 401 });
	let body;
	try {
		body = await request.json();
	} catch {
		return Response.json({ error: "bad json" }, { status: 400 });
	}
	const parsed = tiktokOrderSchema.safeParse(body);
	if (!parsed.success) return Response.json({ error: "invalid request" }, { status: 400 });
	const { order_id, plan_id, telegram_chat_id } = parsed.data;
	const { supabaseAdmin } = await import("./client.server-7gDHDaJZ.mjs");
	const { data, error } = await supabaseAdmin.rpc("mint_tiktok_order_key", {
		p_order_id: order_id,
		p_plan_id: plan_id,
		p_telegram_chat_id: telegram_chat_id,
		p_candidate_key: `TT-${randomBytes(10).toString("hex").toUpperCase()}`
	});
	if (error) {
		if (error.code === "22023" && error.message === "order conflict") return Response.json({ error: "order conflict" }, { status: 409 });
		return Response.json({ error: "key creation failed" }, { status: 500 });
	}
	const result = tiktokKeyResponseSchema.safeParse(data);
	if (!result.success) return Response.json({ error: "key unavailable" }, { status: 500 });
	return Response.json(result.data, { headers: { "Cache-Control": "no-store" } });
} } } });
var telegramUpdateSchema = objectType({
	update_id: numberType().int(),
	message: objectType({
		text: stringType().max(500).optional(),
		chat: objectType({ id: unionType([numberType(), stringType()]) }),
		from: objectType({ first_name: stringType().max(100).optional() }).optional()
	}).optional()
});
function webhookSecret(token) {
	return createHash("sha256").update(`telegram-webhook:${token}`).digest("base64url");
}
function equalSecrets(received, expected) {
	const left = Buffer.from(received);
	const right = Buffer.from(expected);
	return left.length === right.length && timingSafeEqual(left, right);
}
function adminIds(raw) {
	return new Set(raw.split(/[\s,;]+/).map((id) => id.trim()).filter(Boolean));
}
async function safeSend(token, chatId, text) {
	try {
		await sendTelegram(token, chatId, text);
	} catch (error) {
		console.error("Telegram send failed (reply not delivered, request already processed)", error);
	}
}
async function sendTelegram(token, chatId, text) {
	const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
		method: "POST",
		headers: { "content-type": "application/json" },
		body: JSON.stringify({
			chat_id: chatId,
			text,
			parse_mode: "HTML"
		})
	});
	const result = await response.json();
	if (!response.ok || !result.ok) throw new Error(`Telegram send failed [${response.status}]: ${result.description ?? "Unknown error"}`);
}
function parseDuration(text) {
	const parts = text.trim().split(/\s+/);
	if (parts[0]?.toLowerCase() !== "/gen") return null;
	const name = parts[1];
	const period = parts[2]?.toLowerCase();
	if (parts.length !== 3 || !name || !/^[\w.-]{1,40}$/.test(name) || !period) return { invalid: true };
	if (period === "lifetime") return {
		invalid: false,
		name,
		expiresAt: null,
		label: "Lifetime"
	};
	const days = Number(period);
	if (!Number.isInteger(days) || days < 1 || days > 3650) return { invalid: true };
	return {
		invalid: false,
		name,
		expiresAt: new Date(Date.now() + days * 864e5),
		label: `${days} day${days > 1 ? "s" : ""}`
	};
}
async function createAccessKey(expiresAt, name) {
	const keyCode = `TT-${randomBytes(10).toString("hex").toUpperCase()}`;
	const { supabaseAdmin } = await import("./client.server-7gDHDaJZ.mjs");
	const { error } = await supabaseAdmin.from("access_keys").insert({
		key_code: keyCode,
		label: name,
		is_active: true,
		is_admin: false,
		expires_at: expiresAt ? expiresAt.toISOString() : null
	});
	if (error) throw new Error(`Key save failed: ${error.message}`);
	return keyCode;
}
async function revokeAccessKey(keyCode) {
	const { supabaseAdmin } = await import("./client.server-7gDHDaJZ.mjs");
	const { data, error } = await supabaseAdmin.from("access_keys").update({
		is_active: false,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("key_code", keyCode).eq("is_active", true).select("id");
	if (error) {
		console.error("Telegram key revoke failed", error);
		return "error";
	}
	return data && data.length > 0 ? "revoked" : "not-found";
}
var Route = createFileRoute("/api/public/telegram/webhook")({ server: { handlers: { POST: async ({ request }) => {
	const token = process.env["TELEGRAM_BOT_TOKEN"];
	const configuredAdmins = process.env["TELEGRAM_CHAT_ID"];
	if (!token || !configuredAdmins) return new Response("Bot is not configured", { status: 503 });
	if (!equalSecrets(request.headers.get("x-telegram-bot-api-secret-token") ?? "", webhookSecret(token))) return new Response("Unauthorized", { status: 401 });
	const parsed = telegramUpdateSchema.safeParse(await request.json());
	if (!parsed.success || !parsed.data.message?.text) return Response.json({ ok: true });
	const chatId = String(parsed.data.message.chat.id);
	const text = parsed.data.message.text.trim();
	const adminName = parsed.data.message.from?.first_name ?? "Admin";
	if (!adminIds(configuredAdmins).has(chatId)) {
		await safeSend(token, chatId, "⛔ Unauthorized. Admin only.");
		return Response.json({ ok: true });
	}
	if (text === "/start" || text === "/help") {
		await safeSend(token, chatId, "✅ <b>Admin verified</b>\n\nKey banane ke liye:\n<code>/gen rahul 1</code> — 1 day\n<code>/gen rahul 30</code> — 30 days\n<code>/gen rahul lifetime</code> — lifetime\n\nKey band karne ke liye:\n<code>/revoke TT-XXXXXX</code>");
		return Response.json({ ok: true });
	}
	const revokeMatch = text.match(/^\/revoke\s+(\S+)$/i);
	if (revokeMatch) {
		const keyCode = revokeMatch[1].toUpperCase();
		try {
			const result = await revokeAccessKey(keyCode);
			if (result === "revoked") await notifyAdmins(`🚫 <b>Key revoked</b>\n\n<code>${keyCode}</code>\nBy admin: ${esc(adminName)} (${chatId})\nAb ye key kaam nahi karegi, user auto logout hoga.`);
			else if (result === "not-found") await safeSend(token, chatId, `⚠️ Key <code>${keyCode}</code> nahi mili ya pehle se inactive hai.`);
			else await safeSend(token, chatId, "❌ Key revoke nahi hui. Thodi der baad retry karein.");
		} catch (error) {
			console.error("Telegram key revoke failed", error);
			await safeSend(token, chatId, "❌ Key revoke nahi hui. Thodi der baad retry karein.");
		}
		return Response.json({ ok: true });
	}
	const duration = parseDuration(text);
	if (!duration || duration.invalid) {
		await safeSend(token, chatId, "Use: <code>/gen name 1</code> (days) ya <code>/gen name lifetime</code>\nKey band karne ke liye: <code>/revoke TT-XXXXXX</code>");
		return Response.json({ ok: true });
	}
	try {
		const key = await createAccessKey(duration.expiresAt, duration.name);
		await notifyAdmins(`🔑 <b>Access key created</b>\nBy admin: ${esc(adminName)} (${chatId})\n\n<code>${key}</code>\nName: ${duration.name}\nValid: ${duration.label}\nExpires: ${duration.expiresAt ? duration.expiresAt.toISOString().slice(0, 16).replace("T", " ") + " UTC" : "Never"}`);
	} catch (error) {
		console.error("Telegram key generation failed", error);
		await safeSend(token, chatId, "❌ Key create nahi hui. Thodi der baad retry karein.");
	}
	return Response.json({ ok: true });
} } } });
var rootRouteChildren = {
	IndexRoute: Route$7.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$8
	}),
	KeyLoginRoute: Route$6.update({
		id: "/key-login",
		path: "/key-login",
		getParentRoute: () => Route$8
	}),
	AdminSettingsRoute: Route$5.update({
		id: "/admin/settings",
		path: "/admin/settings",
		getParentRoute: () => Route$8
	}),
	AdminTelegramTestRoute: Route$4.update({
		id: "/admin/telegram-test",
		path: "/admin/telegram-test",
		getParentRoute: () => Route$8
	}),
	ApiPublicApifyMediaRoute: Route$3.update({
		id: "/api/public/apify-media",
		path: "/api/public/apify-media",
		getParentRoute: () => Route$8
	}),
	ApiPublicBotTiktokAdminRoute: Route$2.update({
		id: "/api/public/bot/tiktok-admin",
		path: "/api/public/bot/tiktok-admin",
		getParentRoute: () => Route$8
	}),
	ApiPublicBotTiktokKeyRoute: Route$1.update({
		id: "/api/public/bot/tiktok-key",
		path: "/api/public/bot/tiktok-key",
		getParentRoute: () => Route$8
	}),
	ApiPublicTelegramWebhookRoute: Route.update({
		id: "/api/public/telegram/webhook",
		path: "/api/public/telegram/webhook",
		getParentRoute: () => Route$8
	})
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
