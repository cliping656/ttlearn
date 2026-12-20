import { r as __toESM } from "../_runtime.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { C as LoaderCircle, I as CircleCheck, P as CircleX, d as Send } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-BGum70s0.mjs";
import { t as AdminGuard } from "./AdminGuard-DibjwPx6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/telegram-test-Bktn-sda.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TelegramTest = () => {
	const [message, setMessage] = (0, import_react.useState)("✅ Test message from Lovable Cloud");
	const [isSending, setIsSending] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	const handleTest = async () => {
		setIsSending(true);
		setResult(null);
		try {
			const { data, error } = await supabase.functions.invoke("telegram-verify", { body: { text: message } });
			if (error) throw error;
			if (data?.ok) setResult({
				ok: true,
				bot: data.bot?.username || "unknown",
				chatId: data.chatId,
				messageId: data.send?.result?.message_id
			});
			else setResult({
				ok: false,
				step: data?.step || "unknown",
				error: data?.error?.description || JSON.stringify(data?.error || data)
			});
		} catch (err) {
			setResult({
				ok: false,
				step: "network",
				error: err?.message || "Failed to reach edge function"
			});
		} finally {
			setIsSending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background text-foreground flex flex-col items-center px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold mb-2",
					children: "Telegram Connection Test"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground mb-6",
					children: "Sends a test message to the configured Telegram chat to verify the bot token and chat ID."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "text-xs text-muted-foreground font-medium mb-1 block",
					children: "Message"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: message,
					onChange: (e) => setMessage(e.target.value),
					rows: 3,
					maxLength: 500,
					className: "w-full bg-secondary text-foreground rounded-lg px-3 py-2.5 text-sm border border-border focus:border-primary focus:outline-none resize-none mb-4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: handleTest,
					disabled: isSending || !message.trim(),
					className: "w-full bg-primary text-primary-foreground font-semibold rounded-lg py-3 flex items-center justify-center gap-2 disabled:opacity-50",
					children: isSending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "w-4 h-4 animate-spin" }), "Sending..."] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" }), "Send Test Message"] })
				}),
				result?.ok === true && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 rounded-lg border border-green-500/40 bg-green-500/10 p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-green-600 dark:text-green-400",
									children: "Message sent!"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground mt-1",
									children: ["Bot: @", result.bot]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground",
									children: ["Chat ID: ", result.chatId]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground",
									children: ["Message ID: ", result.messageId]
								})
							]
						})]
					})
				}),
				result?.ok === false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 rounded-lg border border-destructive/40 bg-destructive/10 p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "w-5 h-5 text-destructive flex-shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-semibold text-destructive",
									children: ["Failed at: ", result.step]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground mt-1 break-words",
									children: result.error
								}),
								result.step === "sendMessage" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-muted-foreground mt-2 text-xs",
									children: [
										"Tip: Open the bot in Telegram and send it any message first, then update TELEGRAM_CHAT_ID with the correct value from",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "bg-muted px-1 py-0.5 rounded",
											children: "getUpdates"
										}),
										"."
									]
								})
							]
						})]
					})
				})
			]
		})
	});
};
function TelegramTestPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminGuard, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelegramTest, {}) });
}
//#endregion
export { TelegramTestPage as component };
