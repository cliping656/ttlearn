import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-DUzjomlH.mjs";
import { o as objectType, s as stringType, t as booleanType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/accessKeys.functions-DO7kP7Ek.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function getDeviceId() {
	let id = localStorage.getItem("device_id");
	if (!id) {
		id = crypto.randomUUID();
		localStorage.setItem("device_id", id);
	}
	return id;
}
var checkAccessKey = createServerFn({ method: "POST" }).inputValidator((data) => objectType({
	key: stringType().trim().min(1).max(64),
	device_id: stringType().uuid().optional(),
	login: booleanType().optional()
}).parse(data)).handler(createSsrRpc("c8afb44bf8537ec25ce97ab612fd2fbc0ab7fdd99b8d880c8de5e78272be2355"));
//#endregion
export { createSsrRpc as n, getDeviceId as r, checkAccessKey as t };
