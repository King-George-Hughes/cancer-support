const VIDEO_EXT = [".mp4", ".mov", ".wmv", ".avi", ".webm"];

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");

export const isVideo = (src = "") =>
  VIDEO_EXT.some((ext) => src.toLowerCase().split("?")[0].endsWith(ext));

/**
 * Turns an event media value from the API into a URL the browser can load.
 *
 * The API currently returns:
 *   cover_image: "uploads/events/x.jpg"                       (relative path)
 *   images[]:    "https://api.../storage/uploads/events/x.jpg" (403 Forbidden)
 * but the files are actually served at "https://api.../uploads/events/x.jpg".
 *
 * - relative API paths are prefixed with the API origin
 * - "/storage/" is dropped from URLs on the API host
 * - anything else (local assets, other hosts) is returned as-is
 */
export const resolveMediaUrl = (src) => {
  if (!src || typeof src !== "string") return "";

  if (/^https?:\/\//i.test(src)) {
    if (API_ORIGIN && src.startsWith(`${API_ORIGIN}/storage/`)) {
      return `${API_ORIGIN}/${src.slice(`${API_ORIGIN}/storage/`.length)}`;
    }
    return src;
  }

  // Relative upload path from the API, e.g. "uploads/events/x.jpg".
  // Other relative paths ("../images/x.jpg", "/assets/...") are local assets.
  if (API_ORIGIN && /^(storage\/)?uploads\//.test(src)) {
    return `${API_ORIGIN}/${src.replace(/^storage\//, "")}`;
  }

  return src;
};
