//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DUzjomlH.js
var manifest = {
	"5fee6d8aa716e433c21da14eb4811681000274ca045429ac151e8e78ac1a0af7": {
		functionName: "scrapeTikTok_createServerFn_handler",
		importer: () => import("./_ssr/tiktok.functions-Br3uj65t.mjs")
	},
	"6afb3d065b2df30a9f8483009e5eaf40e2e22f4be77a62b76e6dd1efc8d65354": {
		functionName: "authorizeMediaUpload_createServerFn_handler",
		importer: () => import("./_ssr/mediaUpload.functions-rM13nW3N.mjs")
	},
	"c8afb44bf8537ec25ce97ab612fd2fbc0ab7fdd99b8d880c8de5e78272be2355": {
		functionName: "checkAccessKey_createServerFn_handler",
		importer: () => import("./_ssr/accessKeys.functions-C6KDfXVI.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
