//#region node_modules/.nitro/vite/services/ssr/assets/client-BGum70s0.js
var localError = (message) => ({
	data: null,
	error: { message }
});
var supabase = {
	auth: {
		getSession: async () => ({
			data: { session: null },
			error: null
		}),
		getUser: async () => ({
			data: { user: null },
			error: null
		}),
		getClaims: async (_token) => ({
			data: { claims: null },
			error: null
		}),
		onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
	},
	functions: { invoke: async (_name, _opts) => localError("Local mode: Supabase Edge Functions are not available") },
	storage: { from: (_bucket) => ({
		uploadToSignedUrl: async (_path, _token, _file, _opts) => localError("Local media upload is not configured yet"),
		upload: async (_path, _file, _opts) => localError("Local media upload is not configured yet"),
		getPublicUrl: (_path) => ({ data: { publicUrl: "" } })
	}) }
};
//#endregion
export { supabase as t };
