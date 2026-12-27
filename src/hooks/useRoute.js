import { useEffect, useState } from "react";

// Minimal client-side routing hook. Returns the current pathname and a
// navigate() function that updates the URL without a full page reload.
// No external dependencies required.
export function useRoute() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function navigate(to) {
    if (window.location.pathname === to) return;
    window.history.pushState(null, "", to);
    setPathname(to);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return { pathname, navigate };
}
