import api from "../api/SchoolApi"; // adjust path

const KEY = "pfp_cache";

function readCache() {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); } catch { return {}; }
}
function writeCache(cache) {
  try { sessionStorage.setItem(KEY, JSON.stringify(cache)); } catch {}
}

export function readCachedPfp(cacheKey) {
  return readCache()[cacheKey] ?? null;
}
export function clearPfpCache() {
  sessionStorage.removeItem(KEY);
}

// download one image → data URL, or null on any failure
export async function downloadPfp(url) {
  if (!url) return null;
  try {
    const res = await api.get(url, { responseType: "blob" });
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(res.data);
    });
  } catch {
    return null;
  }
}

// existing API, unchanged behavior — still used by other files
export async function getCachedPfp(cacheKey, url) {
  const cache = readCache();
  if (cache[cacheKey]) return cache[cacheKey];
  const dataUrl = await downloadPfp(url);
  if (dataUrl) {
    cache[cacheKey] = dataUrl;
    writeCache(cache);
  }
  return dataUrl; // null on failure, never throws
}

// download + cache many, returns { url: dataUrl|null }
export async function downloadAllPfps(urls) {
  const cache = readCache();
  const result = {};
  await Promise.all(
    urls.filter(Boolean).map(async (url) => {
      const cacheKey = `dashboard:${url}`;
      if (cache[cacheKey]) { result[url] = cache[cacheKey]; return; }
      const dataUrl = await downloadPfp(url);
      result[url] = dataUrl;
      if (dataUrl) { cache[cacheKey] = dataUrl; writeCache(cache); }
    })
  );
  return result;
}