import { useMemo } from "react";
import { backgroundConfig } from "../config/backgroundConfig.js";
import { useMotion } from "../hooks/useMotion.js";

// Ambient page background for the non-hero sections: grid, soft glow orbs and
// floating particles. Fixed behind all content. Fully controlled by
// backgroundConfig.ambient.
export default function Background() {
  const { enabled: motionOn } = useMotion();
  const cfg = backgroundConfig.ambient;

  const particles = useMemo(() => {
    const isSmall = typeof window !== "undefined" && window.innerWidth < 640;
    const count = isSmall ? Math.min(12, cfg.particleCount) : cfg.particleCount;
    // Deterministic pseudo-random so the layout is stable between renders.
    return Array.from({ length: count }, (_, i) => {
      const r = (n) => {
        const x = Math.sin((i + 1) * 9301 + n * 49297) * 233280;
        return x - Math.floor(x);
      };
      return {
        id: i,
        left: `${(r(1) * 100).toFixed(1)}%`,
        size: 2 + Math.round(r(2) * 2),
        duration: 16 + r(3) * 18,
        delay: -r(4) * 30,
        dx: `${Math.round((r(5) - 0.5) * 80)}px`,
        color: r(6) > 0.6 ? "var(--c-accent2)" : "var(--c-accent)",
      };
    });
  }, [cfg.particleCount]);

  if (!cfg.enabled) return <div className="fixed inset-0 -z-0 bg-bg" aria-hidden="true" />;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg" aria-hidden="true">
      {cfg.grid && <div className="bg-grid absolute inset-0" />}

      {cfg.glowOrbs && (
        <>
          <div
            className="absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(16,185,129,0.16), transparent 65%)",
              animation: motionOn ? "drift 18s ease-in-out infinite" : "none",
              willChange: motionOn ? "transform" : "auto",
            }}
          />
          <div
            className="absolute -right-32 top-2/3 h-[26rem] w-[26rem] rounded-full blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(56,189,248,0.12), transparent 65%)",
              animation: motionOn ? "drift 22s ease-in-out infinite reverse" : "none",
              willChange: motionOn ? "transform" : "auto",
            }}
          />
        </>
      )}

      {cfg.particles && motionOn &&
        particles.map((p) => (
          <span
            key={p.id}
            className="absolute bottom-[-10px] rounded-full"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              background: p.color,
              opacity: 0,
              "--dx": p.dx,
              animation: `float-up ${p.duration}s linear ${p.delay}s infinite`,
              willChange: "transform, opacity",
            }}
          />
        ))}
    </div>
  );
}
