// ============================================================================
// useSvaraRelease.js
//
// Fetches the latest published release from the SVARA GitHub Releases repo
// and returns structured release data for display on the SVARA page.
//
// Caching strategy
// ─────────────────
// • Results are stored in localStorage under "svara:release" with a timestamp.
// • Fresh data is used if the cache is less than CACHE_MS old.
// • If a live fetch fails but a cache entry exists (even an old one), the
//   cached data is returned so the page never shows blank metadata.
// • A "stale" flag is set when cached data is being shown after a failed fetch,
//   so the UI can indicate that the information may be outdated.
//
// Return shape
// ─────────────
// {
//   status:   "idle" | "loading" | "ready" | "error",
//   stale:    boolean,          // true when showing cached data after a fetch fail
//   version:  string | null,    // e.g. "v1.2"
//   size:     string | null,    // e.g. "5.1 MB"
//   date:     string | null,    // e.g. "2 January 2027"
//   notes:    string | null,    // raw release body text (markdown)
//   apkUrl:   string,           // permanent latest URL — never version-pinned
// }
// ============================================================================

import { useEffect, useState } from "react";

const API_URL =
  "https://api.github.com/repos/ashishmauryapoma/svara-releases/releases/latest";

// The permanent URL always resolves to the latest release — never version-pinned.
const APK_URL =
  "https://github.com/ashishmauryapoma/svara-releases/releases/latest/download/SVARA.apk";

const APK_ASSET_NAME = "SVARA.apk";
const CACHE_KEY      = "svara:release";
const CACHE_MS       = 10 * 60 * 1000;   // 10 minutes
const TIMEOUT_MS     = 12_000;            // 12-second abort

// ─── Helpers ─────────────────────────────────────────────────────────────────

function bytesToMB(bytes) {
  if (!bytes || bytes <= 0) return null;
  const mb = bytes / (1024 * 1024);
  // Show one decimal place; strip trailing ".0"
  return `${mb.toFixed(1).replace(/\.0$/, "")} MB`;
}

function formatDate(iso) {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return null;
  }
}

function parseRelease(json) {
  const apkAsset = (json.assets || []).find(
    (a) => a.name === APK_ASSET_NAME
  );
  return {
    version:  json.tag_name || json.name || null,
    size:     apkAsset ? bytesToMB(apkAsset.size) : null,
    date:     formatDate(json.published_at),
    notes:    (json.body || "").trim() || null,
    apkUrl:   APK_URL,
  };
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);          // { t, data }
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data }));
  } catch {
    /* localStorage may be unavailable (private browsing, full storage) */
  }
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export function useSvaraRelease() {
  const [state, setState] = useState(() => {
    // Initialise from cache immediately so the page never flashes blank.
    const cached = readCache();
    if (cached) {
      const fresh = Date.now() - cached.t < CACHE_MS;
      return {
        status: fresh ? "ready" : "loading",
        stale:  false,
        ...cached.data,
        apkUrl: APK_URL,
      };
    }
    return {
      status:  "loading",
      stale:   false,
      version: null,
      size:    null,
      date:    null,
      notes:   null,
      apkUrl:  APK_URL,
    };
  });

  useEffect(() => {
    // If we already resolved from a fresh cache, skip the network call.
    if (state.status === "ready" && !state.stale) {
      const cached = readCache();
      if (cached && Date.now() - cached.t < CACHE_MS) return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    (async () => {
      try {
        const res = await fetch(API_URL, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        });

        // 403 / 429 = rate limited; treat as a soft error.
        if (res.status === 403 || res.status === 429) {
          throw new Error("rate-limited");
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const data = parseRelease(json);
        writeCache(data);

        setState({ status: "ready", stale: false, ...data, apkUrl: APK_URL });
      } catch (err) {
        if (err.name === "AbortError") return;

        // Fall back to cache (possibly stale) rather than showing an error.
        const cached = readCache();
        if (cached) {
          setState({
            status: "ready",
            stale:  true,
            ...cached.data,
            apkUrl: APK_URL,
          });
        } else {
          setState((s) => ({ ...s, status: "error", stale: false }));
        }
      } finally {
        clearTimeout(timer);
      }
    })();

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}
