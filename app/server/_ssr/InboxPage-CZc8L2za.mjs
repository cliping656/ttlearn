import { r as __toESM } from "../_runtime.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { D as Heart, b as MessageSquare, f as Search, n as Users, r as User, v as Music, w as Link2 } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/avatar-B2k4AxnX.js
var avatar_default = "/assets/avatar-eyXByq_0.jpg";
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/InboxPage-CZc8L2za.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var InboxLoader = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "flex flex-col items-center gap-4 pt-10",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "tiktok-loader",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tiktok-dot tiktok-dot-cyan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "tiktok-dot tiktok-dot-red" })]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "w-full max-w-md px-4 space-y-3 mt-2",
		children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-11 h-11 rounded-full skeleton flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-32 skeleton rounded" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-48 skeleton rounded opacity-60" })]
			})]
		}, i))
	})]
});
var stories = [
	{
		id: "create",
		label: "Create",
		isCreate: true
	},
	{
		id: "music",
		label: "Music clips"
	},
	{
		id: "syckotclip",
		label: "syckotclip"
	},
	{
		id: "ryan",
		label: "Ryan Walker"
	}
];
var notifications = [
	{
		id: "followers",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "w-5 h-5 text-white" }),
		iconBg: "bg-[hsl(210,80%,55%)]",
		title: "New followers",
		subtitle: "See your new followers here.",
		time: "",
		dot: false
	},
	{
		id: "activity",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-white" }),
		iconBg: "bg-[hsl(350,80%,55%)]",
		title: "Activity",
		subtitle: "nonethv, McRoger Jnr II and 2 others like...",
		time: "",
		dot: false
	},
	{
		id: "system",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-5 h-5 text-white" }),
		iconBg: "bg-muted-foreground/60",
		title: "System notifications",
		subtitle: "Account updates: Inauthentic vi...",
		time: "7 Feb",
		dot: true
	}
];
var chatAvatars = [
	"https://i.pravatar.cc/100?img=1",
	"https://i.pravatar.cc/100?img=3",
	"https://i.pravatar.cc/100?img=5",
	"https://i.pravatar.cc/100?img=8",
	"https://i.pravatar.cc/100?img=9",
	"https://i.pravatar.cc/100?img=12"
];
var chats = [
	{
		id: "1",
		name: "Music clips",
		subtitle: "Say hi to Music clips",
		avatar: chatAvatars[0],
		unseen: 2
	},
	{
		id: "2",
		name: "Ryan Walker",
		subtitle: "Say hi to Ryan Walker",
		avatar: chatAvatars[1],
		unseen: 0
	},
	{
		id: "3",
		name: "Saikal",
		subtitle: "Sent",
		avatar: chatAvatars[2],
		unseen: 1
	},
	{
		id: "4",
		name: "Whop editz",
		subtitle: "Sent",
		avatar: chatAvatars[3],
		unseen: 0
	},
	{
		id: "5",
		name: "Dad's gal😊😘",
		subtitle: "Sent",
		avatar: chatAvatars[4],
		unseen: 3
	},
	{
		id: "6",
		name: "Kiki#😘",
		subtitle: "Sent",
		avatar: chatAvatars[5],
		unseen: 0
	}
];
var InboxPage = () => {
	const [isLoading, setIsLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		setIsLoading(true);
		const t = setTimeout(() => setIsLoading(false), 1500);
		return () => clearTimeout(t);
	}, []);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex-1 overflow-y-auto pb-16 animate-in fade-in",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InboxLoader, {})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex-1 overflow-y-auto pb-16 animate-in fade-in",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between px-4 h-12 mt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "w-6 h-6 text-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-foreground font-bold text-[18px]",
							children: "Inbox"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[hsl(var(--tiktok-cyan))]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[hsl(var(--tiktok-cyan))]" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-6 h-6 text-foreground" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-4 px-4 py-3 overflow-x-auto scrollbar-hide",
				children: stories.map((story) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center gap-1.5 min-w-[60px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-[56px] h-[56px] rounded-full bg-secondary flex items-center justify-center overflow-hidden border-2 border-border",
						children: story.isCreate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative w-full h-full flex items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: avatar_default,
								alt: "",
								className: "w-full h-full object-cover opacity-70"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[hsl(var(--tiktok-cyan))] flex items-center justify-center border-2 border-background",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-white text-[12px] font-bold leading-none",
									children: "+"
								})
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full bg-muted" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground text-[11px] text-center leading-tight truncate w-[64px]",
						children: story.label
					})]
				}, story.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-0",
				children: notifications.map((notif) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "w-full flex items-center gap-3 px-4 py-3.5 hover:bg-secondary/50 transition-colors",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${notif.iconBg}`,
							children: notif.icon
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 text-left min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-foreground text-[15px] font-semibold",
								children: notif.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-muted-foreground text-[13px] truncate",
								children: [notif.subtitle, notif.time && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted-foreground",
									children: [" · ", notif.time]
								})]
							})]
						}),
						notif.dot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2.5 h-2.5 rounded-full bg-[hsl(350,80%,55%)] flex-shrink-0" })
					]
				}, notif.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-border mx-4 my-1" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-0",
				children: chats.map((chat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/50 transition-colors",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-11 h-11 rounded-full bg-muted flex-shrink-0 overflow-hidden",
							children: chat.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: chat.avatar,
								alt: "",
								className: "w-full h-full object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full h-full bg-secondary flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-6 h-6 text-muted-foreground" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 text-left min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[15px] ${chat.unseen > 0 ? "text-foreground font-bold" : "text-foreground font-medium"}`,
								children: chat.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[13px] ${chat.unseen > 0 ? "text-foreground/80" : "text-muted-foreground"}`,
								children: chat.subtitle
							})]
						}),
						chat.unseen > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-5 h-5 rounded-full bg-[hsl(var(--tiktok-red))] flex items-center justify-center flex-shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-white text-[11px] font-bold",
								children: chat.unseen
							})
						})
					]
				}, chat.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-11 h-11 rounded-full bg-secondary flex items-center justify-center flex-shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-5 h-5 text-muted-foreground" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-foreground text-[15px] font-medium",
						children: "Music clips"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground text-[13px]",
						children: "Say hi to Music clips"
					})]
				})]
			})
		]
	});
};
//#endregion
export { InboxPage as default };
