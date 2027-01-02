import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Music,
  Radio,
  ListMusic,
  Compass,
  Library,
  PlayCircle,
  ChevronDown,
  ChevronUp,
  Smartphone,
  Info,
  Clock,
  HardDrive,
  ArrowLeft,
  Menu,
  X,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { svaraConfig } from "../data/svaraConfig.js";
import { social } from "../data/social.js";
import { getSocialIcon } from "../utils/BrandIcons.jsx";

// ─── SVARA brand tokens ───────────────────────────────────────────────────────
// Warm amber-gold primary, deep rose secondary, electric indigo tertiary.
const S = {
  // Primary accent: warm amber-gold
  gold: "#F59E0B",
  goldLight: "#FCD34D",
  goldDark: "#D97706",

  // Secondary: deep rose-coral
  rose: "#F43F5E",
  roseMid: "#FB7185",

  // Tertiary: electric indigo
  indigo: "#6366F1",
  indigoLight: "#818CF8",

  // Backgrounds
  dark: "#09090F",
  surface: "#0F0F1A",
  surfaceAlt: "#14141F",
  surfaceHover: "#1A1A2E",

  // Borders
  border: "rgba(245,158,11,0.15)",
  borderHover: "rgba(245,158,11,0.35)",

  // Text
  textPrimary: "#F1F5F9",
  textSecondary: "#94A3B8",
  textMuted: "#475569",
  textDim: "#334155",

  // Glows
  glow: "0 0 40px -8px rgba(245,158,11,0.4)",
  glowSm: "0 0 18px -4px rgba(245,158,11,0.35)",
  glowRose: "0 0 30px -6px rgba(244,63,94,0.3)",

  // Gradient definitions
  heroGradient: `linear-gradient(135deg, #F59E0B 0%, #F43F5E 50%, #6366F1 100%)`,
  buttonGradient: `linear-gradient(135deg, #D97706 0%, #F59E0B 50%, #FCD34D 100%)`,
};

// ─── Reveal animation wrapper ─────────────────────────────────────────────────
function Reveal({ children, delay = 0, className, style }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// ─── Feature icon map ─────────────────────────────────────────────────────────
const featureIcons = {
  radio: Radio,
  download: Download,
  list: ListMusic,
  compass: Compass,
  library: Library,
  player: PlayCircle,
  music: Music,
};

// ─── Ambient background glow ──────────────────────────────────────────────────
function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Base dark background */}
      <div style={{ position: "absolute", inset: 0, background: S.dark }} />

      {/* Gold orb — top left */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          left: "-5%",
          width: "55vw",
          height: "55vw",
          maxWidth: 700,
          maxHeight: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245,158,11,0.12) 0%, rgba(245,158,11,0.04) 50%, transparent 75%)",
        }}
      />

      {/* Rose orb — bottom right */}
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-5%",
          width: "50vw",
          height: "50vw",
          maxWidth: 650,
          maxHeight: 650,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(244,63,94,0.10) 0%, rgba(244,63,94,0.03) 50%, transparent 75%)",
        }}
      />

      {/* Indigo orb — centre */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "40vw",
          height: "40vw",
          maxWidth: 500,
          maxHeight: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Subtle noise grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.025,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px",
        }}
      />
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function SvaraNav({ onBack }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", id: "svara-home" },
    { label: "Features", id: "svara-features" },
    { label: "Screenshots", id: "svara-screenshots" },
    { label: "Download", id: "svara-download" },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        borderBottom: `1px solid ${scrolled ? S.border : "transparent"}`,
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        backgroundColor: scrolled ? "rgba(9,9,15,0.85)" : "transparent",
        transition: "background-color 0.3s, border-color 0.3s, backdrop-filter 0.3s",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 1.5rem",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo wordmark */}
        <button
          type="button"
          onClick={() => scrollTo("svara-home")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: 0,
          }}
          aria-label="SVARA — go to top"
        >
          {/* Logo image */}
          <img
            src="/projects/svara/svara-app-logo.webp"
            alt="SVARA logo"
            style={{
              width: 32,
              height: 32,
              borderRadius: "0.5rem",
              objectFit: "contain",
            }}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span
            style={{
              fontSize: "1.1rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              background: S.heroGradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            SVARA
          </span>
        </button>

        {/* Desktop nav links */}
        <nav
          aria-label="Page navigation"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
          }}
          className="svara-desktop-nav"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollTo(link.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0.5rem 0.875rem",
                borderRadius: "0.5rem",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: S.textSecondary,
                transition: "color 0.2s, background-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = S.textPrimary;
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = S.textSecondary;
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              {link.label}
            </button>
          ))}

          {/* Download CTA */}
          <a
            href={svaraConfig.download.path}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.5rem 1.125rem",
              borderRadius: "0.6rem",
              background: S.buttonGradient,
              color: "#0A0A0F",
              fontWeight: 700,
              fontSize: "0.85rem",
              textDecoration: "none",
              letterSpacing: "0.02em",
              marginLeft: "0.5rem",
              transition: "filter 0.2s, box-shadow 0.2s",
              boxShadow: S.glowSm,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.filter = "brightness(1.08)";
              e.currentTarget.style.boxShadow = S.glow;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.filter = "brightness(1)";
              e.currentTarget.style.boxShadow = S.glowSm;
            }}
          >
            <Download size={14} />
            Download
          </a>

          {/* Back to portfolio */}
          <button
            type="button"
            onClick={onBack}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              padding: "0.5rem 0.75rem",
              borderRadius: "0.5rem",
              fontSize: "0.8rem",
              color: S.textMuted,
              transition: "color 0.2s",
              marginLeft: "0.25rem",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = S.textSecondary)}
            onMouseLeave={(e) => (e.currentTarget.style.color = S.textMuted)}
            aria-label="Back to portfolio"
          >
            <ArrowLeft size={14} />
            Portfolio
          </button>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="svara-mobile-menu-btn"
          style={{
            background: "none",
            border: `1px solid ${S.border}`,
            borderRadius: "0.5rem",
            padding: "0.5rem",
            cursor: "pointer",
            color: S.textSecondary,
            display: "none",
          }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              overflow: "hidden",
              borderBottom: `1px solid ${S.border}`,
              backgroundColor: "rgba(9,9,15,0.97)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div style={{ padding: "1rem 1.5rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "0.75rem 0.875rem",
                    borderRadius: "0.5rem",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: S.textSecondary,
                    textAlign: "left",
                    transition: "color 0.2s, background-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = S.textPrimary;
                    e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = S.textSecondary;
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  {link.label}
                </button>
              ))}
              <div style={{ height: "0.5rem" }} />
              <a
                href={svaraConfig.download.path}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "0.6rem",
                  background: S.buttonGradient,
                  color: "#0A0A0F",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  textDecoration: "none",
                }}
              >
                <Download size={16} />
                Download SVARA
              </a>
              <button
                type="button"
                onClick={onBack}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
                  padding: "0.75rem",
                  fontSize: "0.85rem",
                  color: S.textMuted,
                }}
              >
                <ArrowLeft size={14} />
                Back to portfolio
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive style injection */}
      <style>{`
        @media (max-width: 768px) {
          .svara-desktop-nav { display: none !important; }
          .svara-mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const { name, tagline, description, download } = svaraConfig;

  const scrollToDownload = () =>
    document.getElementById("svara-download")?.scrollIntoView({ behavior: "smooth" });
  const scrollToFeatures = () =>
    document.getElementById("svara-features")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="svara-home"
      style={{
        padding: "8rem 1.5rem 6rem",
        maxWidth: 1200,
        margin: "0 auto",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* App logo */}
      <Reveal>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 100,
            height: 100,
            borderRadius: "1.75rem",
            background: `linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(244,63,94,0.10) 100%)`,
            border: `1.5px solid ${S.border}`,
            boxShadow: S.glow,
            marginBottom: "2.25rem",
          }}
        >
          <img
            src="/projects/svara/svara-app-logo.webp"
            alt="SVARA application logo"
            style={{
              width: 72,
              height: 72,
              borderRadius: "1.25rem",
              objectFit: "contain",
            }}
            onError={(e) => {
              // Fallback to music icon if logo not yet provided
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling.style.display = "flex";
            }}
          />
          <div
            style={{
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
            }}
          >
            <Music size={36} color={S.gold} />
          </div>
        </div>
      </Reveal>

      {/* App name */}
      <Reveal delay={0.06}>
        <h1
          style={{
            fontSize: "clamp(3rem, 9vw, 6rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.02,
            marginBottom: "1.25rem",
            background: S.heroGradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {name}
        </h1>
      </Reveal>

      {/* Tagline */}
      <Reveal delay={0.11}>
        <p
          style={{
            fontSize: "clamp(1.15rem, 2.8vw, 1.5rem)",
            color: S.textPrimary,
            marginBottom: "1.25rem",
            fontWeight: 500,
            letterSpacing: "-0.01em",
            opacity: 0.9,
          }}
        >
          {tagline}
        </p>
      </Reveal>

      {/* Description */}
      <Reveal delay={0.16}>
        <p
          style={{
            maxWidth: 560,
            margin: "0 auto 2.75rem",
            color: S.textSecondary,
            lineHeight: 1.75,
            fontSize: "1rem",
          }}
        >
          {description}
        </p>
      </Reveal>

      {/* CTA buttons */}
      <Reveal delay={0.21}>
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {download.available ? (
            <a
              href={download.path}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55rem",
                padding: "0.9rem 2.25rem",
                borderRadius: "0.875rem",
                background: S.buttonGradient,
                color: "#0A0A0F",
                fontWeight: 700,
                fontSize: "1rem",
                textDecoration: "none",
                boxShadow: S.glow,
                letterSpacing: "0.01em",
                transition: "filter 0.2s, box-shadow 0.2s, transform 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = "brightness(1.08)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = "brightness(1)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <Download size={18} />
              Download SVARA
            </a>
          ) : (
            <button
              type="button"
              disabled
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55rem",
                padding: "0.9rem 2.25rem",
                borderRadius: "0.875rem",
                background: "rgba(245,158,11,0.10)",
                border: `1px solid ${S.border}`,
                color: S.gold,
                fontWeight: 600,
                fontSize: "1rem",
                cursor: "default",
              }}
            >
              <Clock size={18} />
              Coming Soon
            </button>
          )}

          <button
            type="button"
            onClick={scrollToFeatures}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.55rem",
              padding: "0.9rem 2rem",
              borderRadius: "0.875rem",
              background: "rgba(255,255,255,0.04)",
              border: `1px solid rgba(255,255,255,0.10)`,
              color: S.textSecondary,
              fontWeight: 500,
              fontSize: "1rem",
              cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = S.borderHover;
              e.currentTarget.style.color = S.textPrimary;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.10)";
              e.currentTarget.style.color = S.textSecondary;
            }}
          >
            Explore Features
          </button>
        </div>
      </Reveal>

      {/* Version badge */}
      <Reveal delay={0.28}>
        <p
          style={{
            marginTop: "2.75rem",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            color: S.textDim,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          v{svaraConfig.version}
          {download.releaseDate && ` · Released ${download.releaseDate}`}
          {download.minAndroid && ` · ${download.minAndroid}`}
        </p>
      </Reveal>

      {/* Decorative gradient line */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          maxWidth: 500,
          height: 1,
          background: `linear-gradient(90deg, transparent 0%, ${S.border} 30%, ${S.borderHover} 50%, ${S.border} 70%, transparent 100%)`,
        }}
      />
    </section>
  );
}

// ─── Phone mockup ─────────────────────────────────────────────────────────────
function PhoneMockup({ src, alt, index = 0 }) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      style={{ position: "relative", width: 210, flexShrink: 0 }}
    >
      {/* Phone frame */}
      <div
        style={{
          borderRadius: "2.75rem",
          border: `1.5px solid ${S.border}`,
          background: S.surface,
          boxShadow: `${S.glow}, inset 0 0 0 1px rgba(255,255,255,0.04)`,
          overflow: "hidden",
          aspectRatio: "9/19.5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt}
            onError={() => setFailed(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            style={{
              width: "100%",
              height: "100%",
              background: `linear-gradient(160deg, ${S.surfaceAlt} 0%, ${S.dark} 100%)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.875rem",
              padding: "2rem 1rem",
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "1rem",
                background: `linear-gradient(135deg, ${S.goldDark}, ${S.rose})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: S.glowSm,
              }}
            >
              <Music size={24} color="#fff" />
            </div>
            {/* Skeleton bars */}
            {[85, 65, 75, 55].map((w, i) => (
              <div
                key={i}
                style={{
                  height: i === 0 ? 8 : 6,
                  width: `${w}%`,
                  borderRadius: 4,
                  background:
                    i === 0
                      ? `linear-gradient(90deg, rgba(245,158,11,0.3), rgba(244,63,94,0.2))`
                      : "rgba(255,255,255,0.07)",
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Notch */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 10,
          left: "50%",
          transform: "translateX(-50%)",
          width: 56,
          height: 9,
          borderRadius: "0 0 8px 8px",
          background: S.dark,
          zIndex: 2,
        }}
      />

      {/* Subtle glow under phone */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: -16,
          left: "50%",
          transform: "translateX(-50%)",
          width: "70%",
          height: 20,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(245,158,11,0.18) 0%, transparent 70%)`,
          filter: "blur(8px)",
        }}
      />
    </motion.div>
  );
}

// ─── Screenshots ──────────────────────────────────────────────────────────────
function Screenshots() {
  const { screenshots, name } = svaraConfig;
  const hasScreenshots = screenshots.length > 0;

  return (
    <section
      id="svara-screenshots"
      style={{ padding: "6rem 1.5rem", maxWidth: 1200, margin: "0 auto" }}
    >
      <Reveal>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: S.gold,
            marginBottom: "0.75rem",
            textAlign: "center",
          }}
        >
          screenshots
        </p>
        <h2
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            textAlign: "center",
            color: S.textPrimary,
            marginBottom: "0.75rem",
          }}
        >
          Experience SVARA
        </h2>
        <p
          style={{
            textAlign: "center",
            color: S.textSecondary,
            fontSize: "1rem",
            marginBottom: "3.5rem",
            maxWidth: 480,
            margin: "0 auto 3.5rem",
          }}
        >
          Take a closer look at your music experience.
        </p>
      </Reveal>

      <div
        style={{
          display: "flex",
          gap: "2.5rem",
          justifyContent: "center",
          flexWrap: "wrap",
          alignItems: "flex-end",
        }}
      >
        {hasScreenshots
          ? screenshots.map((src, i) => (
              <PhoneMockup
                key={src}
                src={src}
                alt={`${name} screenshot ${i + 1}`}
                index={i}
              />
            ))
          : [0, 1, 2].map((i) => (
              <PhoneMockup key={i} src="" alt="" index={i} />
            ))}
      </div>

      {!hasScreenshots && (
        <Reveal delay={0.35}>
          <div
            style={{
              textAlign: "center",
              marginTop: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            <AlertCircle size={14} color={S.textDim} />
            <p
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "0.75rem",
                color: S.textDim,
              }}
            >
              Screenshots pending — add paths to{" "}
              <span style={{ color: S.gold }}>src/data/svaraConfig.js</span>
            </p>
          </div>
        </Reveal>
      )}
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function Features() {
  const { features } = svaraConfig;

  return (
    <section
      id="svara-features"
      style={{
        padding: "6rem 1.5rem",
        position: "relative",
      }}
    >
      {/* Section background accent */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, transparent 0%, rgba(245,158,11,0.03) 40%, rgba(244,63,94,0.03) 70%, transparent 100%)`,
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <Reveal>
          <p
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: S.gold,
              marginBottom: "0.75rem",
              textAlign: "center",
            }}
          >
            features
          </p>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              textAlign: "center",
              color: S.textPrimary,
              marginBottom: "0.75rem",
            }}
          >
            Everything You Need. Nothing You Don't.
          </h2>
          <p
            style={{
              textAlign: "center",
              color: S.textSecondary,
              fontSize: "1rem",
              maxWidth: 520,
              margin: "0 auto 3.5rem",
            }}
          >
            Enjoy your music with a clean, intuitive and seamless listening experience.
          </p>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {features.map((f, i) => {
            const Icon = featureIcons[f.icon] || Music;
            return (
              <Reveal key={f.title} delay={i * 0.06}>
                <div
                  style={{
                    background: S.surfaceAlt,
                    border: `1px solid ${S.border}`,
                    borderRadius: "1.5rem",
                    padding: "1.875rem",
                    height: "100%",
                    transition: "box-shadow 0.3s, border-color 0.3s, transform 0.2s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = S.glowSm;
                    e.currentTarget.style.borderColor = S.borderHover;
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = S.border;
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {/* Icon badge */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 46,
                      height: 46,
                      borderRadius: "0.875rem",
                      background: `linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(244,63,94,0.10) 100%)`,
                      marginBottom: "1.125rem",
                    }}
                  >
                    <Icon size={20} color={S.gold} />
                  </div>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      color: S.textPrimary,
                      marginBottom: "0.5rem",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {f.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: S.textSecondary,
                      lineHeight: 1.7,
                    }}
                  >
                    {f.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Download section ─────────────────────────────────────────────────────────
function DownloadSection() {
  const { download, version, name } = svaraConfig;

  return (
    <section
      id="svara-download"
      style={{ padding: "6rem 1.5rem", maxWidth: 800, margin: "0 auto" }}
    >
      <Reveal>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: S.gold,
            marginBottom: "0.75rem",
            textAlign: "center",
          }}
        >
          download
        </p>
        <h2
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            textAlign: "center",
            color: S.textPrimary,
            marginBottom: "0.75rem",
          }}
        >
          Your Music Starts Here.
        </h2>
        <p
          style={{
            textAlign: "center",
            color: S.textSecondary,
            fontSize: "1rem",
            marginBottom: "3rem",
          }}
        >
          Get {name} on your Android device and experience music your way.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div
          style={{
            background: S.surfaceAlt,
            border: `1px solid ${S.border}`,
            borderRadius: "1.75rem",
            padding: "2.5rem",
            boxShadow: download.available ? S.glow : "none",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Card accent gradient */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: S.buttonGradient,
              borderRadius: "1.75rem 1.75rem 0 0",
            }}
          />

          {/* App identity inside card */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              marginBottom: "1.75rem",
              paddingBottom: "1.75rem",
              borderBottom: `1px solid ${S.border}`,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "1rem",
                background: `linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(244,63,94,0.10) 100%)`,
                border: `1px solid ${S.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <img
                src="/projects/svara/svara-app-logo.webp"
                alt="SVARA"
                style={{ width: 40, height: 40, borderRadius: "0.75rem", objectFit: "contain" }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling.style.display = "block";
                }}
              />
              <Music size={22} color={S.gold} style={{ display: "none" }} />
            </div>
            <div>
              <p style={{ fontSize: "1.1rem", fontWeight: 700, color: S.textPrimary, letterSpacing: "-0.01em" }}>
                {name}
              </p>
              <p style={{ fontSize: "0.8rem", color: S.textMuted }}>
                Music Streaming & Player · Android
              </p>
            </div>
          </div>

          {/* App metadata */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1.25rem 2rem",
              marginBottom: "2rem",
              paddingBottom: "2rem",
              borderBottom: `1px solid ${S.border}`,
            }}
          >
            {[
              { icon: Smartphone, label: "Version", value: version },
              { icon: HardDrive, label: "Size", value: download.size },
              { icon: Clock, label: "Release", value: download.releaseDate },
              { icon: Info, label: "Requires", value: download.minAndroid },
            ].map(({ icon: Icon, label, value }) =>
              value ? (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Icon size={14} color={S.gold} />
                  <span
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "0.72rem",
                      color: S.textMuted,
                      letterSpacing: "0.05em",
                    }}
                  >
                    {label}:
                  </span>
                  <span style={{ fontSize: "0.875rem", color: "#CBD5E1" }}>{value}</span>
                </div>
              ) : null
            )}
          </div>

          {/* Download button */}
          {download.available ? (
            <>
              <a
                href={download.path}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "1rem 2.5rem",
                  borderRadius: "0.875rem",
                  background: S.buttonGradient,
                  color: "#0A0A0F",
                  fontWeight: 700,
                  fontSize: "1.05rem",
                  textDecoration: "none",
                  boxShadow: S.glow,
                  letterSpacing: "0.01em",
                  transition: "filter 0.2s, transform 0.15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = "brightness(1.08)";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = "brightness(1)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Download size={19} />
                Download SVARA APK
              </a>

              <p
                style={{
                  marginTop: "1.25rem",
                  fontSize: "0.8rem",
                  color: S.textMuted,
                  lineHeight: 1.65,
                  maxWidth: 500,
                }}
              >
                Hosted on{" "}
                <a
                  href="https://github.com/ashishmauryapoma/ashishmaurya/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#64748B", textUnderlineOffset: 3, textDecoration: "underline" }}
                >
                  GitHub Releases
                </a>
                .
              </p>
            </>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "1rem 2rem",
                  borderRadius: "0.875rem",
                  background: "rgba(245,158,11,0.08)",
                  border: `1px solid ${S.border}`,
                  color: S.gold,
                  fontWeight: 600,
                  fontSize: "1rem",
                  cursor: "not-allowed",
                }}
              >
                <Clock size={18} />
                Coming Soon
              </div>
              <p style={{ fontSize: "0.875rem", color: S.textMuted }}>
                The APK will be available here when the release is ready.
              </p>
            </div>
          )}

          {/* Installation notice */}
          <div
            style={{
              marginTop: "1.75rem",
              padding: "1rem 1.25rem",
              borderRadius: "0.875rem",
              background: "rgba(245,158,11,0.06)",
              border: `1px solid rgba(245,158,11,0.18)`,
              display: "flex",
              gap: "0.75rem",
              alignItems: "flex-start",
            }}
          >
            <Info size={15} color={S.gold} style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: "0.82rem", color: S.textSecondary, lineHeight: 1.65 }}>
              SVARA is distributed outside the Google Play Store. You may need to allow installation
              from unknown sources in your Android settings before installing the APK.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function AboutSection() {
  const { about } = svaraConfig;
  const paragraphs = Array.isArray(about) ? about : [about];

  return (
    <section
      id="svara-about"
      style={{
        padding: "5rem 1.5rem",
        maxWidth: 800,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <Reveal>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: S.gold,
            marginBottom: "0.75rem",
          }}
        >
          about
        </p>
        <h2
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            color: S.textPrimary,
            marginBottom: "2rem",
          }}
        >
          About SVARA
        </h2>
        <div
          style={{
            maxWidth: 620,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          {paragraphs.map((p, i) => (
            <p
              key={i}
              style={{
                color: i === paragraphs.length - 1 ? S.textPrimary : S.textSecondary,
                lineHeight: 1.8,
                fontSize: "1rem",
                fontStyle: i === paragraphs.length - 1 ? "italic" : "normal",
                fontWeight: i === paragraphs.length - 1 ? 500 : 400,
              }}
            >
              {p}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null);
  const { faq } = svaraConfig;

  return (
    <section
      id="svara-faq"
      style={{ padding: "5rem 1.5rem 6rem", maxWidth: 760, margin: "0 auto" }}
    >
      <Reveal>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: S.gold,
            marginBottom: "0.75rem",
            textAlign: "center",
          }}
        >
          faq
        </p>
        <h2
          style={{
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            textAlign: "center",
            color: S.textPrimary,
            marginBottom: "2.75rem",
          }}
        >
          Frequently Asked Questions
        </h2>
      </Reveal>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={i} delay={i * 0.04}>
              <div
                style={{
                  background: S.surfaceAlt,
                  border: `1px solid ${isOpen ? S.borderHover : S.border}`,
                  borderRadius: "1.125rem",
                  overflow: "hidden",
                  transition: "border-color 0.25s",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1.125rem 1.5rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    gap: "1rem",
                  }}
                  aria-expanded={isOpen}
                >
                  <span
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 500,
                      color: isOpen ? S.textPrimary : "#CBD5E1",
                      transition: "color 0.2s",
                    }}
                  >
                    {item.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp size={17} color={S.gold} style={{ flexShrink: 0 }} />
                  ) : (
                    <ChevronDown size={17} color={S.textMuted} style={{ flexShrink: 0 }} />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ padding: "0 1.5rem 1.25rem" }}>
                        <p
                          style={{
                            fontSize: "0.9rem",
                            color: S.textSecondary,
                            lineHeight: 1.75,
                          }}
                        >
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function SvaraFooter({ onBack }) {
  const portfolioUrl = "https://ashishmauryapoma.vercel.app";
  const activeSocials = social.links.filter((l) => l.url);

  return (
    <footer
      style={{
        borderTop: `1px solid ${S.border}`,
        padding: "3rem 1.5rem 2.5rem",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Top row: logo + tagline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "2rem",
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
            <img
              src="/projects/svara/svara-app-logo.webp"
              alt="SVARA logo"
              style={{
                width: 30,
                height: 30,
                borderRadius: "0.5rem",
                objectFit: "contain",
              }}
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            <span
              style={{
                fontSize: "1rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                background: S.heroGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              SVARA
            </span>
          </div>
          <p
            style={{
              fontSize: "0.85rem",
              color: S.textMuted,
              fontStyle: "italic",
            }}
          >
            Your Music. Uninterrupted.
          </p>
        </div>

        {/* Social icons */}
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          {activeSocials.map((link) => {
            const Icon = getSocialIcon(link.icon);
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                title={link.label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 40,
                  height: 40,
                  borderRadius: "0.625rem",
                  background: S.surfaceAlt,
                  border: `1px solid ${S.border}`,
                  color: S.textMuted,
                  textDecoration: "none",
                  transition: "color 0.2s, border-color 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = S.gold;
                  e.currentTarget.style.borderColor = S.borderHover;
                  e.currentTarget.style.boxShadow = S.glowSm;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = S.textMuted;
                  e.currentTarget.style.borderColor = S.border;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Icon size={17} />
              </a>
            );
          })}

          {/* Portfolio link */}
          <a
            href={portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Portfolio website"
            title="Portfolio"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 40,
              height: 40,
              borderRadius: "0.625rem",
              background: S.surfaceAlt,
              border: `1px solid ${S.border}`,
              color: S.textMuted,
              textDecoration: "none",
              transition: "color 0.2s, border-color 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = S.gold;
              e.currentTarget.style.borderColor = S.borderHover;
              e.currentTarget.style.boxShadow = S.glowSm;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = S.textMuted;
              e.currentTarget.style.borderColor = S.border;
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <ExternalLink size={17} />
          </a>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            background: `linear-gradient(90deg, transparent 0%, ${S.border} 30%, ${S.border} 70%, transparent 100%)`,
            marginBottom: "1.5rem",
          }}
        />

        {/* Copyright */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.75rem",
              color: S.textDim,
            }}
          >
            © 2027 SVARA. Made with ❤️ by{" "}
            <a
              href={portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: S.textMuted,
                textDecoration: "underline",
                textUnderlineOffset: 3,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = S.gold)}
              onMouseLeave={(e) => (e.currentTarget.style.color = S.textMuted)}
            >
              Ashish Maurya
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Page root ────────────────────────────────────────────────────────────────
export default function SvaraPage({ onBack }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        color: S.textPrimary,
        fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <AmbientBackground />

      <div style={{ position: "relative", zIndex: 1 }}>
        <SvaraNav onBack={onBack} />

        <main>
          <Hero />
          <Features />
          <Screenshots />
          <DownloadSection />
          <AboutSection />
          <FAQ />
        </main>

        <SvaraFooter onBack={onBack} />
      </div>
    </div>
  );
}
