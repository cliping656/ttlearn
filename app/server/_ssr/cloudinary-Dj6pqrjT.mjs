import { r as __toESM } from "../_runtime.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as supabase } from "./client-BGum70s0.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import { n as createSsrRpc, r as getDeviceId } from "./accessKeys.functions-DO7kP7Ek.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cloudinary-Dj6pqrjT.js
function createUploadQueue(limit = 2) {
	let active = 0;
	const waiting = [];
	return async function run(work) {
		if (active >= limit) await new Promise((resolve) => waiting.push(resolve));
		else active++;
		try {
			return await work();
		} finally {
			const next = waiting.shift();
			if (next) next();
			else active--;
		}
	};
}
function isTransientUploadError(error) {
	const status = Number(error.statusCode ?? error.status);
	return status === 429 || status >= 500 && status <= 599 || !Number.isFinite(status) && /network|failed to fetch|fetch failed/i.test(error.message ?? "");
}
var authorizeMediaUpload = createServerFn({ method: "POST" }).inputValidator((input) => objectType({
	key: stringType().trim().min(1).max(64),
	device_id: stringType().uuid().optional(),
	path: stringType().regex(/^(image|video)\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|gif|mp4|webm|mov|m4v)$/)
}).parse(input)).handler(createSsrRpc("6afb3d065b2df30a9f8483009e5eaf40e2e22f4be77a62b76e6dd1efc8d65354"));
var runUpload = createUploadQueue(2);
var pendingUploads = /* @__PURE__ */ new WeakMap();
var HEIC_MIME_TYPES = /* @__PURE__ */ new Set([
	"image/heic",
	"image/heif",
	"image/heic-sequence",
	"image/heif-sequence"
]);
var isHeicFile = (file) => {
	const fileName = file.name.toLowerCase();
	return HEIC_MIME_TYPES.has(file.type) || fileName.endsWith(".heic") || fileName.endsWith(".heif");
};
var supportsWebP = (() => {
	try {
		return document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp");
	} catch {
		return false;
	}
})();
var compressImage = (file, maxWidth = 1080, quality = .75) => {
	return new Promise((resolve) => {
		if (file.size < 512e3) {
			resolve(file);
			return;
		}
		const img = new window.Image();
		const url = URL.createObjectURL(file);
		img.onload = () => {
			URL.revokeObjectURL(url);
			const w = img.naturalWidth || img.width;
			const h = img.naturalHeight || img.height;
			const scale = Math.min(1, maxWidth / Math.max(w, h));
			const canvas = document.createElement("canvas");
			canvas.width = Math.round(w * scale);
			canvas.height = Math.round(h * scale);
			const ctx = canvas.getContext("2d");
			if (!ctx) {
				resolve(file);
				return;
			}
			ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
			const mime = supportsWebP ? "image/webp" : "image/jpeg";
			canvas.toBlob((blob) => {
				canvas.width = 0;
				canvas.height = 0;
				resolve(blob && blob.size < file.size ? blob : file);
			}, mime, quality);
		};
		img.onerror = () => {
			URL.revokeObjectURL(url);
			resolve(file);
		};
		img.src = url;
	});
};
var convertHeicToJpeg = async (file) => {
	const { default: heic2any } = await import("../_libs/heic2any.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const converted = await heic2any({
		blob: file,
		toType: "image/jpeg",
		quality: .85
	});
	const blob = Array.isArray(converted) ? converted[0] : converted;
	if (!(blob instanceof Blob)) throw new Error("HEIC conversion failed");
	return blob;
};
var prepareImageForUpload = async (file) => {
	let uploadBlob = file;
	let contentType = file.type || "image/jpeg";
	let fallbackExtension = file.name.split(".").pop()?.toLowerCase() || "jpg";
	if (isHeicFile(file)) {
		uploadBlob = await convertHeicToJpeg(file);
		contentType = uploadBlob.type || "image/jpeg";
		fallbackExtension = "jpg";
	}
	uploadBlob = await compressImage(uploadBlob);
	contentType = uploadBlob.type || contentType || "image/jpeg";
	return {
		uploadBlob,
		contentType,
		fallbackExtension
	};
};
var getExtensionFromMimeType = (mimeType, fallback) => {
	switch (mimeType) {
		case "image/jpeg": return "jpg";
		case "image/png": return "png";
		case "image/webp": return "webp";
		case "image/gif": return "gif";
		case "video/mp4": return "mp4";
		case "video/webm": return "webm";
		case "video/quicktime": return "mov";
		default: return fallback;
	}
};
var uploadToCloudinary = async (file, onProgress) => {
	const existing = pendingUploads.get(file);
	if (existing) return existing;
	const task = runUpload(() => uploadFile(file, onProgress));
	pendingUploads.set(file, task);
	try {
		return await task;
	} finally {
		pendingUploads.delete(file);
	}
};
var uploadFile = async (file, onProgress) => {
	if (!file.size) throw new Error("The selected file is empty. Please choose another file.");
	const isVideo = file.type.startsWith("video/") || !file.type && /\.(mp4|webm|mov|m4v)$/i.test(file.name);
	if (!isVideo && !file.type.startsWith("image/") && !/\.(jpg|jpeg|png|webp|gif|heic|heif)$/i.test(file.name)) throw new Error("Choose an image or video file.");
	const resourceType = isVideo ? "video" : "image";
	const originalExt = file.name.split(".").pop()?.toLowerCase() || (isVideo ? "mp4" : "jpg");
	let uploadBlob = file;
	let uploadContentType = file.type || (isVideo ? "video/mp4" : "image/jpeg");
	let fallbackExtension = originalExt;
	if (!isVideo) try {
		const prepared = await prepareImageForUpload(file);
		uploadBlob = prepared.uploadBlob;
		uploadContentType = prepared.contentType;
		fallbackExtension = prepared.fallbackExtension;
	} catch (err) {
		console.warn("Compression failed, using original file:", err);
		uploadBlob = file;
		uploadContentType = file.type || "image/jpeg";
	}
	const ext = getExtensionFromMimeType(uploadContentType, fallbackExtension);
	const fileName = `${resourceType}/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
	if (onProgress) onProgress(10);
	let savedKey;
	try {
		savedKey = JSON.parse(localStorage.getItem("access_key") || "null");
	} catch {}
	const key = savedKey && typeof savedKey === "object" && "key_id" in savedKey && typeof savedKey.key_id === "string" ? savedKey.key_id : "";
	if (!key) throw new Error("Sign in with your project access key before uploading.");
	const signed = await authorizeMediaUpload({ data: {
		key,
		device_id: getDeviceId(),
		path: fileName
	} });
	let result = await supabase.storage.from("media").uploadToSignedUrl(signed.path, signed.token, uploadBlob, {
		contentType: uploadContentType,
		upsert: false
	});
	for (let attempt = 0; result.error && isTransientUploadError(result.error) && attempt < 2; attempt++) {
		await new Promise((resolve) => setTimeout(resolve, 1e3 * 2 ** attempt + Math.random() * 250));
		result = await supabase.storage.from("media").uploadToSignedUrl(signed.path, signed.token, uploadBlob, {
			contentType: uploadContentType,
			upsert: false
		});
	}
	if (result.error || !result.data) {
		const message = result.error?.message ?? "No file was returned";
		throw new Error(/bucket.*not found/i.test(message) ? "Uploads are unavailable: media storage needs to be enabled." : `Upload failed: ${message}`);
	}
	if (onProgress) onProgress(90);
	const { data: urlData } = supabase.storage.from("media").getPublicUrl(result.data.path);
	if (onProgress) onProgress(100);
	return {
		secure_url: urlData.publicUrl,
		public_id: result.data.path,
		resource_type: resourceType,
		format: ext
	};
};
//#endregion
export { uploadToCloudinary as t };
