import { r as __toESM } from "../_runtime.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as getDeviceId, t as checkAccessKey } from "./accessKeys.functions-DO7kP7Ek.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AdminGuard-DibjwPx6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEBOUNCE_MS = 400;
var AdminGuard = ({ children }) => {
	const [checking, setChecking] = (0, import_react.useState)(true);
	const [allowed, setAllowed] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const debounceRef = (0, import_react.useRef)(null);
	const mountedRef = (0, import_react.useRef)(true);
	const verify = (0, import_react.useCallback)(async () => {
		const saved = localStorage.getItem("access_key");
		const device_id = getDeviceId();
		if (!saved) {
			navigate({ to: "/key-login" });
			return;
		}
		let parsed;
		try {
			parsed = JSON.parse(saved);
		} catch {
			navigate({ to: "/key-login" });
			return;
		}
		if (!parsed.is_admin) {
			toast.error("Admin access required");
			navigate({ to: "/" });
			return;
		}
		let data = null;
		try {
			data = await checkAccessKey({ data: {
				key: String(parsed.key_id || ""),
				device_id
			} });
		} catch {
			data = null;
		}
		if (!mountedRef.current) return;
		if (!data || data.valid !== true) {
			localStorage.removeItem("access_key");
			toast.error(data.reason || "Access revoked");
			navigate({ to: "/key-login" });
			return;
		}
		if (typeof data.is_admin === "boolean") {
			parsed.is_admin = data.is_admin;
			localStorage.setItem("access_key", JSON.stringify(parsed));
			if (!data.is_admin) {
				setAllowed(false);
				toast.error("Admin access required");
				navigate({ to: "/" });
				return;
			}
		}
		setAllowed(data.is_admin === true);
		setChecking(false);
	}, [navigate]);
	const debouncedVerify = (0, import_react.useCallback)(() => {
		if (debounceRef.current) window.clearTimeout(debounceRef.current);
		debounceRef.current = window.setTimeout(() => {
			verify();
		}, DEBOUNCE_MS);
	}, [verify]);
	(0, import_react.useEffect)(() => {
		mountedRef.current = true;
		verify();
		const handleFocus = () => debouncedVerify();
		window.addEventListener("focus", handleFocus);
		return () => {
			mountedRef.current = false;
			if (debounceRef.current) window.clearTimeout(debounceRef.current);
			window.removeEventListener("focus", handleFocus);
		};
	}, [verify, debouncedVerify]);
	if (checking) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen bg-background" });
	if (!allowed) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
};
//#endregion
export { AdminGuard as t };
