import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { profile } from "../data/profile.js";
import { backgroundConfig } from "../config/backgroundConfig.js";
import { siteConfig } from "../config/siteConfig.js";
import { useMotion } from "../hooks/useMotion.js";
import { getSocialIcon } from "../utils/BrandIcons.jsx";
import { getVisibleSocialLinks, hasText } from "../utils/helpers.js";

// Decides whether the video should load at all (config, viewport, data saver).
function shouldUseVideo() {
  const cfg = backgroundConfig.hero;
  if (!cfg.videoEnabled || !hasText(cfg.videoUrl)) return false;
  if (typeof window === "undefined") return false;
  if (cfg.disableOnMobile && window.innerWidth < cfg.mobileBreakpointPx) return false;
  const conn = navigator.connection;
  if (cfg.respectSaveData && conn && conn.saveData) return false;
  return true;
}

function HeroVideo() {
  const cfg = backgroundConfig.hero;
  const videoRef = useRef(null);
  const { reduced } = useMotion();
  const [useVideo] = useState(shouldUseVideo);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // Pause for reduced-motion visitors; pause when scrolled out of view to save CPU/battery.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) {
      v.pause();
      return;
    }
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced, useVideo]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Fallback layer: always rendered underneath */}
      <div
        className="absolute inset-0"
        style={{
          background: cfg.fallbackGradient,
          backgroundImage: hasText(cfg.posterUrl) ? `url(${cfg.posterUrl})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {useVideo && !failed && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
          style={{ opacity: ready ? 1 : 0 }}
          src={cfg.videoUrl}
          poster={hasText(cfg.posterUrl) ? cfg.posterUrl : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          tabIndex={-1}
          onCanPlay={() => setReady(true)}
          onError={() => setFailed(true)}
        />
      )}
      {/* Dark overlay for readability */}
      {/* Lighter overlay when there is no video, so the fallback gradient stays visible */}
      <div
        className="absolute inset-0 bg-bg"
        style={{ opacity: useVideo && !failed ? cfg.overlayOpacity : Math.min(cfg.overlayOpacity, 0.25) }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg" />
      <div className="bg-grid absolute inset-0 opacity-60" />
    </div>
  );
}

export default function Hero() {
  const { enter, hover } = useMotion();
  const socials = getVisibleSocialLinks();
  const { availability, resume } = profile;
  const showAvailability = availability.show;

  const goTo = (id) => (e) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-bg" aria-label="Introduction">
      <HeroVideo />

      <div className="container-x relative z-10 pb-20 pt-28">
        <motion.p {...enter(0.05)} className="font-mono text-sm uppercase tracking-[0.3em] text-accent">
          {profile.greeting}
        </motion.p>

        <motion.h1
          {...enter(0.15)}
          className="mt-4 text-[clamp(3.25rem,12vw,8rem)] font-bold leading-[0.95] tracking-tight text-ink"
        >
          {profile.name.toUpperCase()}
          <span className="text-accent">.</span>
        </motion.h1>

        <motion.h2 {...enter(0.3)} className="mt-5 text-xl font-medium text-ink/90 sm:text-3xl">
          {profile.title}
        </motion.h2>

        <motion.p {...enter(0.4)} className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.tagline}
        </motion.p>

        <motion.div {...enter(0.5)} className="mt-9 flex flex-col gap-3 sm:flex-row">
          {siteConfig.sections.projects && (
            <a href="#projects" onClick={goTo("projects")} className="btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
          )}
          {resume.enabled && (
            <a href={resume.path} download={resume.downloadName} className="btn-ghost">
              <Download size={18} /> Download Resume
            </a>
          )}
        </motion.div>

        <motion.div {...enter(0.6)} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          {showAvailability && (
            <p className="flex items-center gap-2.5 font-mono text-sm text-muted">
              <span
                className={`pulse-dot inline-block h-2.5 w-2.5 rounded-full ${
                  availability.available ? "bg-accent text-accent" : "bg-muted text-muted"
                }`}
                aria-hidden="true"
              />
              {availability.available ? availability.text : availability.unavailableText}
            </p>
          )}

          {socials.length > 0 && (
            <ul className="flex items-center gap-2" aria-label="Social links">
              {socials.map((s) => {
                const Icon = getSocialIcon(s.icon);
                return (
                  <li key={s.id}>
                    <motion.a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      whileHover={hover ? { y: -3 } : undefined}
                      className="glass inline-flex h-11 w-11 items-center justify-center rounded-xl text-muted transition hover:border-accent/50 hover:text-accent hover:shadow-glow"
                    >
                      <Icon size={19} />
                    </motion.a>
                  </li>
                );
              })}
            </ul>
          )}
        </motion.div>
      </div>

      <a
        href="#about"
        onClick={goTo(siteConfig.sections.about ? "about" : "contact")}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-muted transition hover:text-accent sm:block"
      >
        <ChevronDown size={26} className="animate-bounce" />
      </a>
    </section>
  );
}
