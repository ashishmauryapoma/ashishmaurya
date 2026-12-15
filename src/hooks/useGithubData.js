import { useEffect, useState } from "react";

const API = (import.meta.env.VITE_GITHUB_API_BASE || "https://api.github.com").replace(/\/$/, "");
const CACHE_MS = 10 * 60 * 1000;

// Fetches public profile + top repositories. Status: idle | loading | ready | error.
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
        const repos = allRepos
          .filter((r) => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
          .slice(0, 6)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            url: r.html_url,
            stars: r.stargazers_count,
            forks: r.forks_count,
            language: r.language,
          }));
        const slim = {
          login: user.login,
          name: user.name,
          avatar: user.avatar_url,
          bio: user.bio,
          publicRepos: user.public_repos,
          followers: user.followers,
          following: user.following,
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
