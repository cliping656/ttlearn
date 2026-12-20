//#region node_modules/.nitro/vite/services/ssr/assets/telegramNotify.server-BRhgsJiU.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var telegramNotify_server_exports = /* @__PURE__ */ __exportAll({
	esc: () => esc,
	notifyAdmins: () => notifyAdmins
});
async function notifyAdmins(text) {
	const token = process.env["TELEGRAM_BOT_TOKEN"];
	const raw = process.env["TELEGRAM_CHAT_ID"];
	if (!token || !raw) return;
	const ids = [...new Set(raw.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean))];
	await Promise.all(ids.map(async (chat_id) => {
		try {
			const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					chat_id,
					text,
					parse_mode: "HTML"
				})
			});
			if (!r.ok) console.error("notifyAdmins failed", r.status, await r.text());
		} catch (e) {
			console.error("notifyAdmins error", e);
		}
	}));
}
function esc(s) {
	return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
//#endregion
export { notifyAdmins as n, telegramNotify_server_exports as r, esc as t };
