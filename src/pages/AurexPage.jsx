import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Download,
  Music,
  Radio,
  Users,
  TrendingUp,
  Compass,
  ChevronDown,
  ChevronUp,
  Smartphone,
  Info,
  Clock,
  HardDrive,
} from "lucide-react";
import { aurexConfig } from "../data/aurexConfig.js";

// ─── Aurex brand tokens (purple / violet — isolated from the main theme) ─────
const A = {
  purple: "#7C3AED",
  violet: "#8B5CF6",
  lavender: "#A78BFA",
  pink: "#C084FC",
  dark: "#0D0A14",
  surface: "#130F1E",
  surfaceAlt: "#1A1428",
  border: "rgba(139,92,246,0.18)",
  glow: "0 0 32px -6px rgba(124,58,237,0.5)",
  glowSm: "0 0 14px -4px rgba(139,92,246,0.4)",
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: A.dark,
    color: "#F8FAFC",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
    overflowX: "hidden",
  },
  // gradient mesh backdrop
  mesh: {
    position: "fixed",
    inset: 0,
    zIndex: 0,
    background: `
      radial-gradient(ellipse 60% 40% at 20% 10%, rgba(124,58,237,0.18) 0%, transparent 70%),
      radial-gradient(ellipse 50% 35% at 80% 80%, rgba(139,92,246,0.14) 0%, transparent 70%),
      radial-gradient(ellipse 40% 30% at 60% 40%, rgba(192,132,252,0.08) 0%, transparent 70%)
    `,
    pointerEvents: "none",
  },
  content: { position: "relative", zIndex: 1 },
};

// ─── Feature icon map ─────────────────────────────────────────────────────────
const featureIcons = {
  radio: Radio,
  download: Download,
  users: Users,
  trending: TrendingUp,
  compass: Compass,
  // legacy keys kept as fallbacks
  music: Music,
};

// ─── Reusable animated reveal ─────────────────────────────────────────────────
function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function AurexNav({ onBack }) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: `1px solid ${A.border}`,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        backgroundColor: "rgba(13,10,20,0.75)",
      }}
    >
      <div
        style={{
          maxWidth: 1152,
          margin: "0 auto",
          padding: "0 1.25rem",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <span
          style={{
            fontFamily: "JetBrains Mono, ui-monospace, monospace",
            fontSize: "1.125rem",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "#F8FAFC",
          }}
        >
          AUREX<span style={{ color: A.violet }}>.APP</span>
        </span>

        {/* Back link */}
        <button
          type="button"
          onClick={onBack}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontSize: "0.875rem",
            color: "#94A3B8",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.5rem 0.75rem",
            borderRadius: "0.5rem",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = A.lavender)}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#94A3B8")}
        >
          <ArrowLeft size={16} />
          Back to portfolio
        </button>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero({ onDownload }) {
  const { name, tagline, description, download } = aurexConfig;

  return (
    <section
      style={{
        padding: "7rem 1.25rem 5rem",
        maxWidth: 1152,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      {/* App icon placeholder */}
      <Reveal>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: "1.5rem",
            background: `linear-gradient(135deg, ${A.purple}, ${A.pink})`,
            boxShadow: A.glow,
            marginBottom: "2rem",
          }}
          aria-hidden="true"
        >
          <Music size={40} color="#fff" />
        </div>
      </Reveal>

      <Reveal delay={0.07}>
        <h1
          style={{
            fontSize: "clamp(2.5rem, 7vw, 4.5rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            marginBottom: "1rem",
            background: `linear-gradient(130deg, #F8FAFC 30%, ${A.lavender} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {name}
        </h1>
      </Reveal>

      <Reveal delay={0.12}>
        <p
          style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
            color: A.lavender,
            marginBottom: "1.25rem",
            fontWeight: 500,
          }}
        >
          {tagline}
        </p>
      </Reveal>

      <Reveal delay={0.16}>
        <p
          style={{
            maxWidth: 540,
            margin: "0 auto 2.5rem",
            color: "#94A3B8",
            lineHeight: 1.7,
            fontSize: "1rem",
          }}
        >
          {description}
        </p>
      </Reveal>

      <Reveal delay={0.2}>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          {/* Primary download / coming-soon button */}
          {download.available ? (
            <a
              href={download.path}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.8rem 2rem",
                borderRadius: "0.75rem",
                background: `linear-gradient(135deg, ${A.purple}, ${A.violet})`,
                color: "#fff",
                fontWeight: 600,
                fontSize: "0.95rem",
                textDecoration: "none",
                boxShadow: A.glow,
                transition: "filter 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = "brightness(1.12)";
                e.currentTarget.style.boxShadow = A.glowSm;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = "brightness(1)";
                e.currentTarget.style.boxShadow = A.glow;
              }}
            >
              <Download size={18} />
              Download APK
            </a>
          ) : (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.8rem 2rem",
                borderRadius: "0.75rem",
                background: "rgba(139,92,246,0.12)",
                border: `1px solid ${A.border}`,
                color: A.lavender,
                fontWeight: 600,
                fontSize: "0.95rem",
                cursor: "default",
              }}
            >
              <Clock size={18} />
              Coming Soon
            </span>
          )}

          {/* Scroll to features */}
          <button
            type="button"
            onClick={() => document.getElementById("aurex-features")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.8rem 1.75rem",
              borderRadius: "0.75rem",
              background: "rgba(255,255,255,0.04)",
              border: `1px solid ${A.border}`,
              color: "#94A3B8",
              fontWeight: 500,
              fontSize: "0.95rem",
              cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = A.violet;
              e.currentTarget.style.color = A.lavender;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = A.border;
              e.currentTarget.style.color = "#94A3B8";
            }}
          >
            See Features
          </button>
        </div>
      </Reveal>

      {/* Version badge */}
      <Reveal delay={0.26}>
        <p
          style={{
            marginTop: "2.5rem",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            color: "#475569",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          v{download.releaseDate ? `${aurexConfig.version} · Released ${download.releaseDate}` : aurexConfig.version}
          {download.minAndroid && ` · ${download.minAndroid}`}
        </p>
      </Reveal>
    </section>
  );
}

// ─── Phone Mockup ─────────────────────────────────────────────────────────────
function PhoneMockup({ src, alt }) {
  return (
    <div
      style={{
        position: "relative",
        width: 220,
        flexShrink: 0,
      }}
    >
      {/* Phone frame */}
      <div
        style={{
          borderRadius: "2.5rem",
          border: `2px solid ${A.border}`,
          background: A.surface,
          boxShadow: `${A.glow}, inset 0 0 0 1px rgba(255,255,255,0.05)`,
          overflow: "hidden",
          aspectRatio: "9/19",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        aria-hidden={!src}
      >
        {src ? (
          <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          /* Placeholder illustration */
          <div
            style={{
              width: "100%",
              height: "100%",
              background: `linear-gradient(160deg, ${A.surfaceAlt} 0%, ${A.dark} 100%)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.75rem",
              padding: "2rem 1rem",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "1rem",
                background: `linear-gradient(135deg, ${A.purple}, ${A.pink})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Music size={28} color="#fff" />
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  height: 8,
                  width: 90,
                  borderRadius: 4,
                  background: "rgba(139,92,246,0.3)",
                  margin: "0 auto 0.5rem",
                }}
              />
              <div
                style={{
                  height: 6,
                  width: 60,
                  borderRadius: 4,
                  background: "rgba(255,255,255,0.08)",
                  margin: "0 auto",
                }}
              />
            </div>
            {/* Fake track list lines */}
            {[80, 65, 72].map((w, i) => (
              <div
                key={i}
                style={{
                  height: 6,
                  width: `${w}%`,
                  borderRadius: 3,
                  background: "rgba(255,255,255,0.07)",
                }}
              />
            ))}
          </div>
        )}
      </div>
      {/* Notch */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: "50%",
          transform: "translateX(-50%)",
          width: 60,
          height: 10,
          borderRadius: "0 0 10px 10px",
          background: A.dark,
          zIndex: 2,
        }}
        aria-hidden="true"
      />
    </div>
  );
}

// ─── Screenshots ──────────────────────────────────────────────────────────────
function Screenshots() {
  const { screenshots, name } = aurexConfig;
  const count = screenshots.length;

  return (
    <section style={{ padding: "5rem 1.25rem", maxWidth: 1152, margin: "0 auto" }}>
      <Reveal>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: A.violet,
            marginBottom: "0.75rem",
            textAlign: "center",
          }}
        >
          screenshots
        </p>
        <h2
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.25rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            textAlign: "center",
            color: "#F8FAFC",
            marginBottom: "3rem",
          }}
        >
          See it in action
        </h2>
      </Reveal>

      <div
        style={{
          display: "flex",
          gap: "2rem",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {count === 0
          ? /* Show 3 placeholder mockups when no screenshots are configured */
            [0, 1, 2].map((i) => (
              <Reveal key={i} delay={i * 0.08}>
                <PhoneMockup src="" alt="" />
              </Reveal>
            ))
          : screenshots.map((src, i) => (
              <Reveal key={src} delay={i * 0.08}>
                <PhoneMockup src={src} alt={`${name} screenshot ${i + 1}`} />
              </Reveal>
            ))}
      </div>

      {count === 0 && (
        <Reveal delay={0.3}>
          <p
            style={{
              textAlign: "center",
              marginTop: "2rem",
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.75rem",
              color: "#475569",
            }}
          >
            Screenshots coming soon — add paths to{" "}
            <span style={{ color: A.violet }}>src/data/aurexConfig.js</span>
          </p>
        </Reveal>
      )}
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function Features() {
  const { features } = aurexConfig;

  return (
    <section
      id="aurex-features"
      style={{
        padding: "5rem 1.25rem",
        background: `linear-gradient(180deg, transparent 0%, rgba(124,58,237,0.05) 50%, transparent 100%)`,
      }}
    >
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        <Reveal>
          <p
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: A.violet,
              marginBottom: "0.75rem",
              textAlign: "center",
            }}
          >
            features
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 4vw, 2.25rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              textAlign: "center",
              color: "#F8FAFC",
              marginBottom: "3rem",
            }}
          >
            What Aurex offers
          </h2>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {features.map((f, i) => {
            const Icon = featureIcons[f.icon] || Music;
            return (
              <Reveal key={f.title} delay={i * 0.07}>
                <div
                  style={{
                    background: A.surfaceAlt,
                    border: `1px solid ${A.border}`,
                    borderRadius: "1.25rem",
                    padding: "1.75rem",
                    transition: "box-shadow 0.25s, border-color 0.25s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = A.glowSm;
                    e.currentTarget.style.borderColor = "rgba(139,92,246,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.borderColor = A.border;
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 44,
                      height: 44,
                      borderRadius: "0.75rem",
                      background: "rgba(139,92,246,0.15)",
                      marginBottom: "1rem",
                    }}
                  >
                    <Icon size={20} color={A.lavender} />
                  </div>
                  <h3
                    style={{
                      fontSize: "1rem",
                      fontWeight: 600,
                      color: "#F8FAFC",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {f.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "#94A3B8", lineHeight: 1.65 }}>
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
  const { download, version, name } = aurexConfig;

  return (
    <section style={{ padding: "5rem 1.25rem", maxWidth: 760, margin: "0 auto" }}>
      <Reveal>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: A.violet,
            marginBottom: "0.75rem",
            textAlign: "center",
          }}
        >
          download
        </p>
        <h2
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.25rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            textAlign: "center",
            color: "#F8FAFC",
            marginBottom: "2.5rem",
          }}
        >
          Get {name}
        </h2>
      </Reveal>

      <Reveal delay={0.08}>
        <div
          style={{
            background: A.surfaceAlt,
            border: `1px solid ${A.border}`,
            borderRadius: "1.5rem",
            padding: "2rem 2.5rem",
            boxShadow: download.available ? A.glow : "none",
          }}
        >
          {/* Meta row */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1.5rem",
              marginBottom: "2rem",
              paddingBottom: "1.5rem",
              borderBottom: `1px solid ${A.border}`,
            }}
          >
            {[
              { icon: Smartphone, label: "Version", value: version },
              { icon: HardDrive, label: "Size", value: download.size },
              { icon: Clock, label: "Release", value: download.releaseDate },
              { icon: Info, label: "Requires", value: download.minAndroid },
            ].map(({ icon: Icon, label, value }) =>
              value ? (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <Icon size={15} color={A.violet} />
                  <span
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "0.75rem",
                      color: "#64748B",
                    }}
                  >
                    {label}:
                  </span>
                  <span style={{ fontSize: "0.875rem", color: "#CBD5E1" }}>{value}</span>
                </div>
              ) : null
            )}
          </div>

          {/* Download button or coming soon */}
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
                  padding: "0.9rem 2.25rem",
                  borderRadius: "0.75rem",
                  background: `linear-gradient(135deg, ${A.purple}, ${A.violet})`,
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "1rem",
                  textDecoration: "none",
                  boxShadow: A.glow,
                  transition: "filter 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.12)")}
                onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
              >
                <Download size={19} />
                Download {download.filename}
              </a>
              <p
                style={{
                  marginTop: "1rem",
                  fontSize: "0.8rem",
                  color: "#475569",
                  lineHeight: 1.6,
                }}
              >
                Hosted on{" "}
                <a
                  href="https://github.com/ashishmauryapoma/ashishmaurya/releases/tag/v1.0.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#64748B", textUnderlineOffset: 3, textDecoration: "underline" }}
                >
                  GitHub Releases
                </a>
                . Distributed outside the Google Play Store — you will need to enable{" "}
                <strong style={{ color: "#64748B" }}>Install from unknown sources</strong> in your
                Android settings before installing.
              </p>
            </>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.9rem 2rem",
                  borderRadius: "0.75rem",
                  background: "rgba(139,92,246,0.1)",
                  border: `1px solid ${A.border}`,
                  color: A.lavender,
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  cursor: "not-allowed",
                }}
              >
                <Clock size={18} />
                Coming Soon
              </div>
              <p style={{ fontSize: "0.875rem", color: "#64748B" }}>
                The APK will be available here when the release is ready.
              </p>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function AboutSection() {
  const { about } = aurexConfig;
  const paragraphs = Array.isArray(about) ? about : [about];

  return (
    <section
      style={{
        padding: "4rem 1.25rem",
        maxWidth: 760,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <Reveal>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: A.violet,
            marginBottom: "0.75rem",
          }}
        >
          about
        </p>
        <h2
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.25rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#F8FAFC",
            marginBottom: "1.5rem",
          }}
        >
          About Aurex
        </h2>
        <div style={{ maxWidth: 580, margin: "0 auto", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {paragraphs.map((p, i) => (
            <p key={i} style={{ color: "#94A3B8", lineHeight: 1.75, fontSize: "1rem" }}>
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
  const { faq } = aurexConfig;

  return (
    <section style={{ padding: "4rem 1.25rem 5rem", maxWidth: 760, margin: "0 auto" }}>
      <Reveal>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "0.72rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: A.violet,
            marginBottom: "0.75rem",
            textAlign: "center",
          }}
        >
          faq
        </p>
        <h2
          style={{
            fontSize: "clamp(1.6rem, 4vw, 2.25rem)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            textAlign: "center",
            color: "#F8FAFC",
            marginBottom: "2.5rem",
          }}
        >
          Frequently asked questions
        </h2>
      </Reveal>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={i} delay={i * 0.05}>
              <div
                style={{
                  background: A.surfaceAlt,
                  border: `1px solid ${isOpen ? "rgba(139,92,246,0.4)" : A.border}`,
                  borderRadius: "1rem",
                  overflow: "hidden",
                  transition: "border-color 0.2s",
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
                    padding: "1.1rem 1.5rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    gap: "1rem",
                  }}
                  aria-expanded={isOpen}
                >
                  <span style={{ fontSize: "0.95rem", fontWeight: 500, color: "#F8FAFC" }}>
                    {item.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp size={18} color={A.violet} style={{ flexShrink: 0 }} />
                  ) : (
                    <ChevronDown size={18} color="#64748B" style={{ flexShrink: 0 }} />
                  )}
                </button>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ padding: "0 1.5rem 1.25rem" }}
                  >
                    <p style={{ fontSize: "0.9rem", color: "#94A3B8", lineHeight: 1.7 }}>
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function AurexFooter({ onBack }) {
  return (
    <footer
      style={{
        borderTop: `1px solid ${A.border}`,
        padding: "2rem 1.25rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "0.8rem",
          color: "#475569",
          marginBottom: "0.75rem",
        }}
      >
        Aurex · v{aurexConfig.version} · Built by{" "}
        <button
          type="button"
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: A.violet,
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "inherit",
            padding: 0,
            textDecoration: "underline",
            textUnderlineOffset: 3,
          }}
        >
          Ashish Maurya
        </button>
      </p>
      <p style={{ fontSize: "0.75rem", color: "#334155" }}>
        Part of{" "}
        <button
          type="button"
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "#475569",
            cursor: "pointer",
            fontSize: "inherit",
            padding: 0,
            textDecoration: "underline",
            textUnderlineOffset: 3,
          }}
        >
          ashishmauryapoma.vercel.app
        </button>
      </p>
    </footer>
  );
}

// ─── Page root ────────────────────────────────────────────────────────────────
export default function AurexPage({ onBack }) {
  return (
    <div style={styles.page}>
      {/* Fixed gradient mesh */}
      <div style={styles.mesh} aria-hidden="true" />

      <div style={styles.content}>
        <AurexNav onBack={onBack} />
        <Hero />
        <Screenshots />
        <Features />
        <DownloadSection />
        <AboutSection />
        <FAQ />
        <AurexFooter onBack={onBack} />
      </div>
    </div>
  );
}
