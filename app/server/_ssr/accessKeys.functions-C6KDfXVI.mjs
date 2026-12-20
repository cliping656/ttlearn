import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { o as objectType, s as stringType, t as booleanType } from "../_libs/zod.mjs";
import { n as getRequestIP$1, t as getRequestHeader } from "./request-response-DbOUurvW.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/accessKeys.functions-C6KDfXVI.js
function resolveClientIp(headers, fallback, vercel) {
	return (vercel ? headers.get("x-vercel-forwarded-for") || headers.get("x-real-ip") : headers.get("cf-connecting-ip"))?.split(",")[0]?.trim() || fallback || "unknown";
}
var MAX_FAILS = 5;
var WINDOW_MS = 9e5;
var KEY_PATTERN = /^TT-[0-9A-F]{12,32}$/;
var checkAccessKey_createServerFn_handler = createServerRpc({
	id: "c8afb44bf8537ec25ce97ab612fd2fbc0ab7fdd99b8d880c8de5e78272be2355",
	name: "checkAccessKey",
	filename: "src/lib/accessKeys.functions.ts"
}, (opts) => checkAccessKey.__executeServer(opts));
var checkAccessKey = createServerFn({ method: "POST" }).inputValidator((data) => objectType({
	key: stringType().trim().min(1).max(64),
	device_id: stringType().uuid().optional(),
	login: booleanType().optional()
}).parse(data)).handler(checkAccessKey_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-7gDHDaJZ.mjs");
	const identityHeaders = new Headers();
	for (const name of [
		"cf-connecting-ip",
		"x-vercel-forwarded-for",
		"x-real-ip"
	]) {
		const value = getRequestHeader(name);
		if (value) identityHeaders.set(name, value);
	}
	const ip = resolveClientIp(identityHeaders, getRequestIP$1(), process.env["VERCEL"] === "1");
	const since = (/* @__PURE__ */ new Date(Date.now() - WINDOW_MS)).toISOString();
	const { count } = await supabaseAdmin.from("login_attempts").select("id", {
		count: "exact",
		head: true
	}).eq("ip", ip).eq("success", false).gte("created_at", since);
	const locked = (count ?? 0) >= MAX_FAILS;
	const fail = async (reason) => {
		await alertFail(locked ? "Blocked (too many tries)" : reason);
		if (locked) return {
			valid: false,
			reason: "Bahut galat try. 15 minute baad try karein."
		};
		await supabaseAdmin.from("login_attempts").insert({
			ip,
			success: false
		});
		await new Promise((r) => setTimeout(r, 1e3));
		return {
			valid: false,
			reason
		};
	};
	const key = data.key.normalize("NFKC").replace(/[\s\u200B-\u200D\u2060\uFEFF`'"]/g, "").replace(/[\u2010-\u2015\u2212]/g, "-").toUpperCase();
	const { notifyAdmins, esc } = await import("./telegramNotify.server-BRhgsJiU.mjs").then((n) => n.r);
	const ua = esc((getRequestHeader("user-agent") || "unknown").slice(0, 120));
	const when = (/* @__PURE__ */ new Date()).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
	const alertFail = async (reason) => {
		if (data.login && (count ?? 0) === 0) await notifyAdmins(`⚠️ <b>Login failed</b>\nKey: <code>${esc(key.slice(0, 40))}</code>\nReason: ${esc(reason)}\nIP: ${esc(ip)}\nDevice: ${ua}\nTime: ${when} IST`);
	};
	if (!KEY_PATTERN.test(key)) return fail("Invalid ya revoked key");
	const { data: row, error } = await supabaseAdmin.from("access_keys").select("key_code, label, is_active, is_admin, expires_at").eq("key_code", key).maybeSingle();
	if (error) {
		console.error("Access key check failed", error);
		return {
			valid: false,
			transient: true,
			reason: "Server error, retry karein"
		};
	}
	if (!row || !row.is_active) return fail("Invalid ya revoked key");
	if (row.expires_at && new Date(row.expires_at) <= /* @__PURE__ */ new Date()) {
		await alertFail("Key expired");
		return {
			valid: false,
			reason: "Key expire ho gayi"
		};
	}
	const { data: deviceAllowed, error: deviceError } = await supabaseAdmin.rpc("check_access_key_device", {
		p_key: key,
		p_device: data.device_id ?? "",
		p_register: data.login === true
	});
	if (deviceError) {
		console.error("Access key device check failed", deviceError);
		return {
			valid: false,
			transient: true,
			reason: "Server error, retry karein"
		};
	}
	if (deviceAllowed !== true) return {
		valid: false,
		reason: "Is key ki device limit poori ho gayi. Pehle se registered device par login karein."
	};
	if ((count ?? 0) > 0) await supabaseAdmin.from("login_attempts").delete().eq("ip", ip).eq("success", false);
	if (data.login) {
		const { count: recent } = await supabaseAdmin.from("login_attempts").select("id", {
			count: "exact",
			head: true
		}).eq("ip", ip).eq("success", true).eq("key_code", row.key_code).gte("created_at", (/* @__PURE__ */ new Date(Date.now() - 216e5)).toISOString());
		const alreadyNotified = (recent ?? 0) > 0;
		await supabaseAdmin.from("login_attempts").insert({
			ip,
			success: true,
			key_code: row.key_code
		});
		if (!alreadyNotified) await notifyAdmins(`✅ <b>Login success</b>\nName: ${esc(row.label ?? "-")}\nKey: <code>${row.key_code}</code>\nExpires: ${row.expires_at ? new Date(row.expires_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST" : "Lifetime"}\nIP: ${esc(ip)}\nDevice: ${ua}\nTime: ${when} IST`);
	}
	return {
		valid: true,
		key_id: row.key_code,
		label: row.label ?? row.key_code,
		expires_at: row.expires_at,
		is_admin: row.is_admin
	};
});
//#endregion
export { checkAccessKey_createServerFn_handler };
