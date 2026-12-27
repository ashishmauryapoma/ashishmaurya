import { useEffect, useState } from "react";
import { projects } from "../data/projects.js";

const API = (import.meta.env.VITE_GITHUB_API_BASE || "https://api.github.com").replace(/\/$/, "");
const CACHE_MS = 10 * 60 * 1000;

// Collect the set of repo full-names (owner/repo) that have a verified github
// URL in projects.js. Used to filter API results to only portfolio repos.
function getProjectRepoNames() {
  const names = new Set();
  for (const p of projects) {
    if (!p.github) continue;
    try {
      const url = new URL(p.github);
      // pathname is "/owner/repo" — strip leading slash and any trailing slash
      const parts = url.pathname.replace(/^\/|\/$/g, "").split("/");
      if (parts.length >= 2) names.add(parts.slice(0, 2).join("/").toLowerCase());
    } catch {
      /* ignore malformed URLs */
    }
  }
  return names;
}

// Build a lookup of repo full-name → project description from projects.js so
// we can fall back to it when the GitHub API description is missing.
function getProjectDescriptions() {
  const map = new Map();
  for (const p of projects) {
    if (!p.github) continue;
    try {
      const url = new URL(p.github);
      const parts = url.pathname.replace(/^\/|\/$/g, "").split("/");
      if (parts.length >= 2) {
        map.set(parts.slice(0, 2).join("/").toLowerCase(), p.description || "");
      }
    } catch {
      /* ignore */
    }
  }
  return map;
}

// Fetches public profile + repositories matching projects listed in projects.js.
// Status: idle | loading | ready | error.
// Results are cached in sessionStorage to stay well below the unauthenticated rate limit.
export function useGithubData(username) {
  const [state, setState] = useState({ status: username ? "loading" : "idle", user: null, repos: [] });

  useEffect(() => {
    if (!username) {
      setState({ status: "idle", user: null, repos: [] });
      return;
    }
    const cacheKey = `gh:${username}`;
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (cached && Date.now() - cached.t < CACHE_MS) {
        setState({ status: "ready", user: cached.user, repos: cached.repos });
        return;
      }
    } catch {
      /* ignore storage errors */
    }

    const controller = new AbortController();
    setState((s) => ({ ...s, status: "loading" }));

    (async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`${API}/users/${encodeURIComponent(username)}`, { signal: controller.signal }),
          fetch(`${API}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`, {
            signal: controller.signal,
          }),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error("GitHub API request failed");
        const user = await uRes.json();
        const allRepos = await rRes.json();

        const projectRepoNames = getProjectRepoNames();
        const projectDescriptions = getProjectDescriptions();

        // Keep only repos that correspond to a project with a verified github URL.
        const repos = allRepos
          .filter((r) => projectRepoNames.has(r.full_name.toLowerCase()))
          .map((r) => {
            const key = r.full_name.toLowerCase();
            return {
              id: r.id,
              name: r.name,
              // Prefer the GitHub description; fall back to the project description.
              description: r.description || projectDescriptions.get(key) || "",
              url: r.html_url,
              stars: r.stargazers_count,
              forks: r.forks_count,
              language: r.language,
            };
          });

        const slim = {
          login: user.login,
          name: user.name,
          avatar: user.avatar_url,
          bio: user.bio,
          publicRepos: user.public_repos,
          url: user.html_url,
        };
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), user: slim, repos }));
        } catch {
          /* ignore */
        }
        setState({ status: "ready", user: slim, repos });
      } catch (err) {
        if (err.name === "AbortError") return;
        setState({ status: "error", user: null, repos: [] });
      }
    })();

    return () => controller.abort();
  }, [username]);

  return state;
}
