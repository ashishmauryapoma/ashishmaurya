import { useEffect, useState } from "react";
import { animationConfig } from "../config/animationConfig.js";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

// Central place components ask "should I animate?" and "how fast?".
export function useMotion() {
  const reduced = usePrefersReducedMotion();
  const enabled = animationConfig.enabled && !reduced;
  const speed = animationConfig.speed || 1;
  const dur = (s) => (enabled ? s * speed : 0);

  // Props for a section/element that fades up when scrolled into view.
  const reveal = (delay = 0) =>
    enabled && animationConfig.scrollEffects
      ? {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: animationConfig.scrollOnce, margin: "-60px" },
          transition: { duration: dur(0.6), delay: delay * speed, ease: [0.22, 1, 0.36, 1] },
        }
      : {};

  // Props for an element animating on mount (hero).
  const enter = (delay = 0) =>
    enabled
      ? {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: dur(0.7), delay: delay * speed, ease: [0.22, 1, 0.36, 1] },
        }
      : {};

  const hover = enabled && animationConfig.hoverEffects;

  return { enabled, reduced, speed, dur, reveal, enter, hover };
}
