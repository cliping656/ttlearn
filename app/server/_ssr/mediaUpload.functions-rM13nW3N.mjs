import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/mediaUpload.functions-rM13nW3N.js
var authorizeMediaUpload_createServerFn_handler = createServerRpc({
	id: "6afb3d065b2df30a9f8483009e5eaf40e2e22f4be77a62b76e6dd1efc8d65354",
	name: "authorizeMediaUpload",
	filename: "src/lib/mediaUpload.functions.ts"
}, (opts) => authorizeMediaUpload.__executeServer(opts));
var authorizeMediaUpload = createServerFn({ method: "POST" }).inputValidator((input) => objectType({
	key: stringType().trim().min(1).max(64),
	device_id: stringType().uuid().optional(),
	path: stringType().regex(/^(image|video)\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|gif|mp4|webm|mov|m4v)$/)
}).parse(input)).handler(authorizeMediaUpload_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-7gDHDaJZ.mjs");
	const { data: key, error } = await supabaseAdmin.from("access_keys").select("id,is_active,expires_at").eq("key_code", data.key.toUpperCase()).maybeSingle();
	if (error || !key?.is_active || key.expires_at && Date.parse(key.expires_at) <= Date.now()) throw new Error("A valid project access key is required to upload.");
	const { data: deviceAllowed, error: deviceError } = await supabaseAdmin.rpc("check_access_key_device", {
		p_key: data.key.toUpperCase(),
		p_device: data.device_id ?? "",
		p_register: false
	});
	if (deviceError || deviceAllowed !== true) throw new Error("Upload requires a registered device for this key.");
	const { data: signed, error: uploadError } = await supabaseAdmin.storage.from("media").createSignedUploadUrl(data.path, { upsert: false });
	if (uploadError || !signed) throw new Error("Media upload could not be authorized. Please retry.");
	return {
		path: signed.path,
		token: signed.token
	};
});
//#endregion
export { authorizeMediaUpload_createServerFn_handler };
