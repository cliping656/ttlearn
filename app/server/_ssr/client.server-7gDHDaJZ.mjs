import { randomUUID } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
//#region node_modules/.nitro/vite/services/ssr/assets/client.server-7gDHDaJZ.js
var DB_PATH = process.env["LOCAL_DB_PATH"] || "/var/lib/tiktok-editor/tiktok.db";
mkdirSync(dirname(DB_PATH), { recursive: true });
var db = new DatabaseSync(DB_PATH);
db.exec(`
CREATE TABLE IF NOT EXISTS access_keys (
  id TEXT PRIMARY KEY,
  key_code TEXT NOT NULL UNIQUE,
  label TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  is_admin INTEGER NOT NULL DEFAULT 0,
  expires_at TEXT,
  max_devices INTEGER,
  used_devices TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS login_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip TEXT NOT NULL,
  key_code TEXT,
  success INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS bot_orders (
  order_id TEXT PRIMARY KEY,
  plan_id TEXT NOT NULL,
  telegram_chat_id TEXT NOT NULL,
  key_id TEXT,
  created_at TEXT NOT NULL
);
`);
var nowIso = () => (/* @__PURE__ */ new Date()).toISOString();
var toBool = (v) => v === 1 || v === true;
var toInt = (v) => v === true ? 1 : v === false ? 0 : v;
function mapAccessKey(row) {
	if (!row) return null;
	return {
		...row,
		is_active: toBool(row.is_active),
		is_admin: toBool(row.is_admin),
		used_devices: (() => {
			try {
				return JSON.parse(String(row.used_devices ?? "[]"));
			} catch {
				return [];
			}
		})()
	};
}
function mapAttempt(row) {
	if (!row) return null;
	return {
		...row,
		success: toBool(row.success)
	};
}
function project(row, cols) {
	if (!row) return null;
	if (!cols) return row;
	const out = {};
	for (const c of cols) out[c] = row[c];
	return out;
}
var UUID_RE = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
var Query = class {
	table;
	op = "select";
	cols = null;
	countExact = false;
	head = false;
	filters = [];
	patch = null;
	insertRow = null;
	constructor(table) {
		this.table = table;
	}
	select(cols, opts) {
		if (cols) this.cols = cols.split(",").map((c) => c.trim()).filter(Boolean);
		if (opts?.count === "exact") this.countExact = true;
		if (opts?.head) this.head = true;
		return this;
	}
	eq(col, val) {
		this.filters.push({
			col,
			op: "=",
			val
		});
		return this;
	}
	gte(col, val) {
		this.filters.push({
			col,
			op: ">=",
			val
		});
		return this;
	}
	insert(row) {
		this.op = "insert";
		this.insertRow = row;
		return this;
	}
	update(patch) {
		this.op = "update";
		this.patch = patch;
		return this;
	}
	delete() {
		this.op = "delete";
		return this;
	}
	whereSql() {
		if (!this.filters.length) return {
			sql: "",
			params: []
		};
		const params = [];
		return {
			sql: ` WHERE ${this.filters.map((f) => {
				params.push(toInt(f.val));
				return `"${f.col}" ${f.op} ?`;
			}).join(" AND ")}`,
			params
		};
	}
	runSelect() {
		const { sql, params } = this.whereSql();
		const rows = db.prepare(`SELECT * FROM "${this.table}"${sql}`).all(...params);
		return this.table === "access_keys" ? rows.map((r) => mapAccessKey(r)) : this.table === "login_attempts" ? rows.map((r) => mapAttempt(r)) : rows;
	}
	execute() {
		try {
			if (this.op === "insert") {
				const row = { ...this.insertRow };
				if (this.table === "access_keys") {
					row.id = row.id || randomUUID();
					row.created_at = row.created_at || nowIso();
					row.updated_at = row.updated_at || nowIso();
					row.is_active = toInt(row.is_active ?? 1);
					row.is_admin = toInt(row.is_admin ?? 0);
					if (Array.isArray(row.used_devices)) row.used_devices = JSON.stringify(row.used_devices);
					else if (row.used_devices == null) row.used_devices = "[]";
					db.prepare(`INSERT INTO access_keys (id, key_code, label, is_active, is_admin, expires_at, max_devices, used_devices, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(row.id, row.key_code, row.label ?? null, row.is_active, row.is_admin, row.expires_at ?? null, row.max_devices ?? null, row.used_devices, row.created_at, row.updated_at);
					return {
						data: [mapAccessKey(row)],
						error: null
					};
				}
				if (this.table === "login_attempts") {
					row.created_at = row.created_at || nowIso();
					row.success = toInt(row.success ?? 0);
					const info = db.prepare(`INSERT INTO login_attempts (ip, key_code, success, created_at) VALUES (?, ?, ?, ?)`).run(row.ip, row.key_code ?? null, row.success, row.created_at);
					return {
						data: [{
							...mapAttempt(row),
							id: Number(info.lastInsertRowid)
						}],
						error: null
					};
				}
				if (this.table === "bot_orders") {
					row.created_at = row.created_at || nowIso();
					db.prepare(`INSERT INTO bot_orders (order_id, plan_id, telegram_chat_id, key_id, created_at) VALUES (?, ?, ?, ?, ?)`).run(row.order_id, row.plan_id, row.telegram_chat_id, row.key_id ?? null, row.created_at);
					return {
						data: [row],
						error: null
					};
				}
				return {
					data: null,
					error: { message: `insert into ${this.table} is not supported locally` }
				};
			}
			if (this.op === "update") {
				const matched = this.runSelect();
				const patch = { ...this.patch };
				if (patch.is_active !== void 0) patch.is_active = toInt(patch.is_active);
				if (patch.is_admin !== void 0) patch.is_admin = toInt(patch.is_admin);
				if (patch.used_devices !== void 0 && Array.isArray(patch.used_devices)) patch.used_devices = JSON.stringify(patch.used_devices);
				const sets = Object.keys(patch).map((k) => `"${k}" = ?`).join(", ");
				const vals = Object.values(patch);
				const { sql, params } = this.whereSql();
				if (sets) db.prepare(`UPDATE "${this.table}" SET ${sets}${sql}`).run(...vals, ...params);
				return {
					data: matched.map((r) => project({
						...r,
						...patch,
						is_active: patch.is_active !== void 0 ? toBool(patch.is_active) : r.is_active,
						is_admin: patch.is_admin !== void 0 ? toBool(patch.is_admin) : r.is_admin
					}, this.cols)),
					error: null
				};
			}
			if (this.op === "delete") {
				const { sql, params } = this.whereSql();
				db.prepare(`DELETE FROM "${this.table}"${sql}`).run(...params);
				return {
					data: null,
					error: null
				};
			}
			if (this.head && this.countExact) {
				const { sql, params } = this.whereSql();
				return {
					data: null,
					count: db.prepare(`SELECT COUNT(*) AS c FROM "${this.table}"${sql}`).get(...params).c,
					error: null
				};
			}
			const rows = this.runSelect();
			return {
				data: rows.map((r) => project(r, this.cols)),
				count: this.countExact ? rows.length : void 0,
				error: null
			};
		} catch (e) {
			const msg = e instanceof Error ? e.message : String(e);
			return {
				data: null,
				error: {
					message: msg,
					code: /UNIQUE constraint failed/.test(msg) ? "23505" : void 0
				}
			};
		}
	}
	async maybeSingle() {
		const res = this.execute();
		if (res.error) return {
			data: null,
			error: res.error
		};
		const arr = res.data || [];
		return {
			data: arr.length ? project(arr[0], this.cols) : null,
			error: null
		};
	}
	then(onfulfilled, onrejected) {
		return Promise.resolve(this.execute()).then(onfulfilled, onrejected);
	}
};
function checkAccessKeyDevice(p_key, p_device, p_register) {
	db.exec("BEGIN IMMEDIATE");
	try {
		const k = mapAccessKey(db.prepare(`SELECT * FROM access_keys WHERE key_code = ?`).get(p_key));
		if (!k || !k.is_active || k.expires_at && new Date(String(k.expires_at)) <= /* @__PURE__ */ new Date()) {
			db.exec("COMMIT");
			return false;
		}
		if (k.max_devices == null) {
			db.exec("COMMIT");
			return true;
		}
		if (!p_device || !UUID_RE.test(p_device)) {
			db.exec("COMMIT");
			return false;
		}
		const used = k.used_devices || [];
		if (used.includes(p_device)) {
			db.exec("COMMIT");
			return true;
		}
		if (!p_register || used.length >= k.max_devices) {
			db.exec("COMMIT");
			return false;
		}
		used.push(p_device);
		db.prepare(`UPDATE access_keys SET used_devices = ?, updated_at = ? WHERE id = ?`).run(JSON.stringify(used), nowIso(), k.id);
		db.exec("COMMIT");
		return true;
	} catch {
		try {
			db.exec("ROLLBACK");
		} catch {}
		return false;
	}
}
function mintTiktokOrderKey(args) {
	const { p_order_id, p_plan_id, p_telegram_chat_id, p_candidate_key } = args;
	if (!(p_order_id && [
		"day",
		"week",
		"month",
		"lifetime"
	].includes(p_plan_id) && /^-?\d{1,20}$/.test(p_telegram_chat_id || "") && /^TT-[0-9A-F]{20}$/.test(p_candidate_key || ""))) return {
		data: null,
		error: {
			message: "invalid request",
			code: "22023"
		}
	};
	db.exec("BEGIN IMMEDIATE");
	try {
		db.prepare(`INSERT INTO bot_orders (order_id, plan_id, telegram_chat_id, created_at) VALUES (?, ?, ?, ?) ON CONFLICT(order_id) DO NOTHING`).run(p_order_id, p_plan_id, p_telegram_chat_id, nowIso());
		const order = db.prepare(`SELECT * FROM bot_orders WHERE order_id = ?`).get(p_order_id);
		if (order.plan_id !== p_plan_id || order.telegram_chat_id !== p_telegram_chat_id) {
			db.exec("ROLLBACK");
			return {
				data: null,
				error: {
					message: "order conflict",
					code: "22023"
				}
			};
		}
		if (order.key_id) {
			const k = mapAccessKey(db.prepare(`SELECT * FROM access_keys WHERE id = ?`).get(order.key_id));
			db.exec("COMMIT");
			return {
				data: {
					product: "tiktok",
					key_code: String(k.key_code),
					expires_at: k.expires_at ?? null,
					reused: true
				},
				error: null
			};
		}
		const days = p_plan_id === "day" ? 1 : p_plan_id === "week" ? 7 : p_plan_id === "month" ? 30 : null;
		const expiresAt = days === null ? null : new Date(Date.now() + days * 864e5).toISOString();
		const id = randomUUID();
		db.prepare(`INSERT INTO access_keys (id, key_code, label, is_active, is_admin, expires_at, used_devices, created_at, updated_at) VALUES (?, ?, ?, 1, 0, ?, '[]', ?, ?)`).run(id, p_candidate_key, `bot:${p_telegram_chat_id}`, expiresAt, nowIso(), nowIso());
		db.prepare(`UPDATE bot_orders SET key_id = ? WHERE order_id = ?`).run(id, p_order_id);
		db.exec("COMMIT");
		return {
			data: {
				product: "tiktok",
				key_code: p_candidate_key,
				expires_at: expiresAt,
				reused: false
			},
			error: null
		};
	} catch (e) {
		try {
			db.exec("ROLLBACK");
		} catch {}
		return {
			data: null,
			error: { message: e instanceof Error ? e.message : String(e) }
		};
	}
}
async function rpc(name, args) {
	if (name === "check_access_key_device") return {
		data: checkAccessKeyDevice(String(args.p_key ?? ""), String(args.p_device ?? ""), args.p_register === true),
		error: null
	};
	if (name === "mint_tiktok_order_key") return mintTiktokOrderKey(args);
	return {
		data: null,
		error: { message: `Local RPC ${name} is not implemented` }
	};
}
var supabaseAdmin = {
	from: (table) => new Query(table),
	rpc,
	storage: { from: (_bucket) => ({ createSignedUploadUrl: async (_path, _opts) => ({
		data: null,
		error: { message: "Local media upload is not configured yet" }
	}) }) }
};
//#endregion
export { supabaseAdmin };
