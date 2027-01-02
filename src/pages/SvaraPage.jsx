import { useState, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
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
  RefreshCw,
  Tag,
  Sparkles,
} from "lucide-react";
import { svaraConfig } from "../data/svaraConfig.js";
import { social } from "../data/social.js";
import { getSocialIcon } from "../utils/BrandIcons.jsx";
import { useSvaraRelease } from "../hooks/useSvaraRelease.js";

// ─── Constants ────────────────────────────────────────────────────────────────
const LOGO = "/projects/svara/svara-app-logo.webp";
const PORTFOLIO_URL = "https://ashishmauryapoma.vercel.app";
const RELEASES_URL = "https://github.com/ashishmauryapoma/svara-releases/releases";

const NAV_LINKS = [
  { label: "Home", id: "svara-home" },
  { label: "Features", id: "svara-features" },
  { label: "Screenshots", id: "svara-screenshots" },
  { label: "Download", id: "svara-download" },
  { label: "FAQ", id: "svara-faq" },
];

const featureIcons = {
  radio: Radio,
  download: Download,
  list: ListMusic,
  compass: Compass,
  library: Library,
  player: PlayCircle,
  music: Music,
};

// "Cover art" gradients for the feature cards, taken from the app's palette
const COVERS = [
  "linear-gradient(135deg,#1D4ED8,#06B6D4)",
  "linear-gradient(135deg,#6D28D9,#A855F7)",
  "linear-gradient(135deg,#0F766E,#17D38A)",
  "linear-gradient(135deg,#2979FF,#8B5CF6)",
  "linear-gradient(135deg,#0369A1,#14E0C8)",
  "linear-gradient(135deg,#4338CA,#2979FF)",
];

// Captions describe what is visible in each screenshot, matched by file name
const SHOTS = [
  {
    key: "player",
    title: "Now Playing",
    text: "Large artwork, playback controls, Up Next and Lyrics tabs.",
  },
  {
    key: "playlist",
    title: "Playlists",
    text: "Open a playlist, then play it in order or shuffle it.",
  },
  {
    key: "library",
    title: "Your Library",
    text: "Liked songs, playlists and downloads in one place.",
  },
];

function getShots() {
  return (svaraConfig.screenshots || []).map((src, i) => {
    const file = src.split("/").pop().toLowerCase();
    // "playlist" does not contain "player", so the matches never collide
    const meta = SHOTS.find((s) => file.includes(s.key));
    return {
      src,
      key: meta?.key ?? `shot-${i}`,
      title: meta?.title ?? `Screen ${i + 1}`,
      text: meta?.text ?? "",
    };
  });
}

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// ─── Styles (scoped with the "sv-" prefix) ────────────────────────────────────
const styles = `
.sv-root{--bg:#050912;--panel:#0C1424;--panel2:#14233B;--line:rgba(145,160,184,.14);
  --text:#F4F7FF;--soft:#A7B4CB;--muted:#7C8AA5;--blue:#287BFF;--cyan:#35D9F2;--teal:#17F0C4;
  min-height:100vh;position:relative;overflow-x:clip;background:var(--bg);color:var(--text);
  font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
.sv-root *,.sv-root *::before,.sv-root *::after{box-sizing:border-box}
.sv-root h1,.sv-root h2,.sv-root h3,.sv-root p{margin:0}
.sv-root button{font:inherit;cursor:pointer}
.sv-root a{color:inherit;text-decoration:none}
.sv-root :focus-visible{outline:2px solid var(--cyan);outline-offset:3px}
.sv-root section[id]{scroll-margin-top:80px}
.sv-wrap{max-width:1180px;margin:0 auto;padding-left:clamp(1.1rem,4vw,2rem);padding-right:clamp(1.1rem,4vw,2rem)}
.sv-section{padding-top:clamp(3.5rem,8vw,6.5rem);padding-bottom:0}
.sv-h2{font-size:clamp(1.75rem,4vw,2.75rem);font-weight:800;letter-spacing:-.035em;line-height:1.12}
.sv-sub{color:var(--soft);line-height:1.7;margin-top:.7rem!important;max-width:34rem}
.sv-head{margin-bottom:2.25rem}
.sv-grad{background:linear-gradient(100deg,var(--teal),var(--cyan) 35%,var(--blue));
  -webkit-background-clip:text;background-clip:text;color:transparent}

.sv-btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;min-height:48px;
  padding:.8rem 1.7rem;border-radius:999px;border:1px solid transparent;font-weight:700;font-size:.95rem;
  line-height:1;transition:transform .18s,filter .18s,background-color .18s}
.sv-root a.sv-btn-primary{background:linear-gradient(100deg,var(--teal),var(--cyan) 45%,#4EA0FF);color:#03101F;
  box-shadow:0 10px 34px -12px rgba(53,217,242,.75)}
.sv-btn-primary:hover{filter:brightness(1.08);transform:translateY(-2px)}
.sv-btn-ghost{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.14);color:var(--text)}
.sv-btn-ghost:hover{background:rgba(255,255,255,.1)}
.sv-btn-soon{background:rgba(53,217,242,.08);border-color:rgba(53,217,242,.28);color:var(--cyan)}
.sv-root button.sv-btn-soon{cursor:default}

/* Navigation */
.sv-header{position:sticky;top:0;z-index:100;border-bottom:1px solid transparent;transition:background-color .25s,border-color .25s}
.sv-header.is-solid{background:rgba(5,9,18,.88);border-color:var(--line);
  -webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}
.sv-bar{height:68px;display:flex;align-items:center;justify-content:space-between;gap:1rem}
.sv-brand{display:flex;align-items:center;gap:.6rem;background:none;border:0;padding:0;color:var(--text);
  font-weight:800!important;letter-spacing:.16em}
.sv-brand img{width:38px;height:38px;border-radius:10px;object-fit:contain}
.sv-links{display:flex;align-items:center;gap:.15rem}
.sv-link{background:none;border:0;color:var(--soft);padding:.55rem .8rem;border-radius:999px;font-size:.875rem!important;
  font-weight:500!important;display:inline-flex;align-items:center;gap:.4rem;transition:color .18s,background-color .18s}
.sv-link:hover{color:var(--text);background:rgba(255,255,255,.07)}
.sv-nav-cta{min-height:38px;padding:.55rem 1.1rem;font-size:.85rem;margin-left:.6rem}
.sv-menu-btn{display:none;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;
  background:rgba(255,255,255,.05);border:1px solid var(--line);color:var(--text)}
.sv-drawer{overflow:hidden;background:rgba(5,9,18,.98);border-bottom:1px solid var(--line)}
.sv-drawer-in{display:flex;flex-direction:column;gap:.2rem;padding-top:.5rem;padding-bottom:1.25rem;
  max-height:calc(100vh - 68px);overflow-y:auto}
.sv-drawer .sv-link{font-size:1rem!important;padding:.8rem;justify-content:flex-start}

/* Hero */
.sv-hero{position:relative;isolation:isolate}
.sv-hero::before{content:"";position:absolute;z-index:-1;inset:-68px 0 0;pointer-events:none;
  -webkit-mask-image:linear-gradient(#000 72%,transparent);mask-image:linear-gradient(#000 72%,transparent);
  background:radial-gradient(55% 55% at 78% 40%,rgba(40,123,255,.28),transparent 70%),
    radial-gradient(40% 45% at 8% 15%,rgba(23,240,196,.12),transparent 70%),
    radial-gradient(35% 35% at 60% 90%,rgba(139,92,246,.14),transparent 70%)}
.sv-hero-grid{display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:3rem;
  padding-top:clamp(2rem,6vw,5rem);padding-bottom:1rem}
.sv-hero-logo{width:92px;height:92px;border-radius:24px;object-fit:contain;display:block;margin-bottom:1.25rem;
  box-shadow:0 20px 50px -18px rgba(53,217,242,.6)}
.sv-title{font-size:clamp(4rem,11vw,8rem);font-weight:900;letter-spacing:-.055em;line-height:.95;padding-right:.08em}
.sv-tagline{font-size:clamp(1.3rem,3vw,1.9rem);font-weight:700;letter-spacing:-.025em;margin-top:.9rem!important}
.sv-desc{color:var(--soft);line-height:1.75;max-width:32rem;margin-top:1rem!important}
.sv-actions{display:flex;flex-wrap:wrap;gap:.8rem;margin-top:1.8rem}
.sv-meta{color:var(--muted);font-size:.8rem;margin-top:1.25rem!important;letter-spacing:.03em}
.sv-eq{display:flex;align-items:center;gap:4px;height:30px;margin-top:1.5rem;overflow:hidden}
.sv-eq i{flex:0 0 4px;height:100%;border-radius:4px;background:linear-gradient(var(--teal),var(--blue));
  transform:scaleY(.3);animation:sv-eq 1.4s ease-in-out infinite alternate}
@keyframes sv-eq{to{transform:scaleY(1)}}

/* Phones: screenshots are shown whole, with nothing drawn over them */
.sv-phone{padding:7px;border-radius:34px;background:linear-gradient(160deg,#2A3B5C,#0D1526 40%,#1A2944);
  box-shadow:0 30px 60px -25px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.07)}
.sv-screen{position:relative;aspect-ratio:9/20;border-radius:27px;overflow:hidden;background:#080D18;
  display:flex;align-items:center;justify-content:center}
.sv-screen img{width:100%;height:100%;object-fit:contain;display:block}
.sv-stage{position:relative;width:100%;max-width:470px;margin:0 auto;aspect-ratio:1/1.24}
.sv-stage>div{position:absolute;width:48%}
.sv-stage .sv-front{left:26%;top:0;z-index:2}
.sv-stage .sv-left{left:0;top:11%;width:42%;transform:rotate(-7deg);opacity:.85}
.sv-stage .sv-right{right:0;top:11%;width:42%;transform:rotate(7deg);opacity:.85}

/* Introduction */
.sv-intro{display:grid;grid-template-columns:.8fr 1.2fr;gap:2.5rem;padding:clamp(1.5rem,5vw,3.5rem);
  border-radius:28px;border:1px solid var(--line);
  background:linear-gradient(135deg,rgba(40,123,255,.13),rgba(12,20,36,.75) 55%,rgba(23,240,196,.07))}
.sv-intro p{color:var(--soft);line-height:1.85}
.sv-intro p+p{margin-top:1rem}
.sv-intro p:last-child:not(:first-child){color:var(--text);font-weight:600}

/* Features */
.sv-features{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:1rem}
.sv-features>div{display:flex}
.sv-card{width:100%;background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:.9rem;
  transition:background-color .2s,transform .2s}
.sv-card:hover{background:var(--panel2);transform:translateY(-4px)}
.sv-cover{height:128px;border-radius:12px;display:flex;align-items:flex-end;justify-content:space-between;padding:.9rem;
  color:#fff;box-shadow:0 14px 30px -18px rgba(0,0,0,.9)}
.sv-cover span{display:flex;align-items:flex-end;gap:3px;height:34px;opacity:.55}
.sv-cover span i{width:4px;border-radius:3px;background:#fff}
.sv-card h3{font-size:1.02rem;font-weight:700;margin:1rem .2rem .35rem}
.sv-card p{color:var(--soft);font-size:.875rem;line-height:1.65;margin:0 .2rem .35rem}

/* Screenshot gallery */
.sv-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:2rem;justify-items:center}
.sv-shot{width:100%;max-width:280px;margin:0}
.sv-shot figcaption{text-align:center;padding-top:1.1rem}
.sv-shot strong{display:block;font-size:1.05rem}
.sv-shot figcaption span{display:block;color:var(--soft);font-size:.85rem;line-height:1.6;margin-top:.3rem}
.sv-hint{display:none}

/* Download */
.sv-download{position:relative;overflow:hidden;border-radius:30px;padding:clamp(1.4rem,5vw,3.5rem);
  border:1px solid rgba(53,217,242,.22);display:grid;grid-template-columns:1.1fr .9fr;gap:2.5rem;align-items:center;
  background:radial-gradient(90% 130% at 0% 0%,rgba(40,123,255,.32),transparent 60%),
    radial-gradient(70% 120% at 100% 100%,rgba(23,240,196,.16),transparent 60%),var(--panel)}
.sv-app{display:flex;align-items:center;gap:1rem;margin-top:1.5rem}
.sv-app img{width:64px;height:64px;border-radius:17px;object-fit:contain}
.sv-app small{display:block;color:var(--soft);margin-top:.2rem}
.sv-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.7rem}
.sv-fact{background:rgba(5,9,18,.6);border:1px solid var(--line);border-radius:14px;padding:.85rem 1rem;color:var(--cyan)}
.sv-fact small{display:block;color:var(--muted);font-size:.72rem;margin:.45rem 0 .15rem}
.sv-fact b{color:var(--text);font-size:.9rem;font-weight:600;overflow-wrap:anywhere}
.sv-note{display:flex;gap:.7rem;margin-top:1rem;padding:1rem;border-radius:14px;background:rgba(5,9,18,.6);
  color:var(--soft);font-size:.82rem;line-height:1.65}
.sv-note svg{flex-shrink:0;margin-top:3px;color:var(--cyan)}
.sv-hosted{color:var(--muted);font-size:.8rem;margin-top:1rem!important}
.sv-root .sv-hosted a{text-decoration:underline;text-underline-offset:3px;color:var(--soft)}

/* FAQ */
.sv-faq{max-width:800px}
.sv-faq-item{border-bottom:1px solid var(--line)}
.sv-faq-q{width:100%;display:flex;justify-content:space-between;align-items:center;gap:1rem;text-align:left;
  background:none;border:0;color:var(--text);padding:1.2rem .25rem;font-weight:600!important}
.sv-faq-q:hover{color:var(--cyan)}
.sv-faq-q svg{flex-shrink:0;color:var(--cyan)}
.sv-faq-a{padding:0 .25rem 1.3rem!important;color:var(--soft);font-size:.92rem;line-height:1.75}

/* Footer */
.sv-footer{margin-top:clamp(4rem,9vw,7rem);border-top:1px solid var(--line);padding:3rem 0 6.5rem;text-align:center}
.sv-footer .sv-brand{justify-content:center}
.sv-socials{display:flex;flex-wrap:wrap;justify-content:center;gap:.7rem;margin:1.75rem 0}
.sv-social{width:44px;height:44px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;
  border:1px solid var(--line);background:var(--panel);transition:color .18s,border-color .18s}
.sv-root .sv-social{color:var(--soft)}
.sv-root .sv-social:hover{color:var(--cyan);border-color:var(--cyan)}
.sv-copy{color:var(--muted);font-size:.8rem}
.sv-root .sv-copy a{text-decoration:underline;text-underline-offset:3px;color:var(--soft)}

/* Mini-player style download bar */
.sv-dock{position:fixed;z-index:90;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));
  width:min(440px,calc(100% - 24px));margin-left:calc(min(440px,100% - 24px) / -2);
  display:flex;align-items:center;gap:.75rem;padding:.55rem .6rem;border-radius:18px;
  background:rgba(20,35,59,.94);border:1px solid rgba(53,217,242,.22);box-shadow:0 18px 40px -12px #000;
  -webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.sv-dock img{width:44px;height:44px;border-radius:11px;object-fit:contain}
.sv-dock div{flex:1;min-width:0}
.sv-dock b{display:block;font-size:.9rem}
.sv-dock small{display:block;color:var(--soft);font-size:.74rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sv-dock .sv-btn{min-height:42px;padding:.65rem 1.1rem;font-size:.85rem}

@media (max-width:900px){
  .sv-links{display:none}
  .sv-menu-btn{display:inline-flex}
  .sv-hero-grid,.sv-intro,.sv-download{grid-template-columns:minmax(0,1fr)}
  .sv-hero-grid{text-align:center;gap:2.75rem}
  .sv-hero-logo{margin-left:auto;margin-right:auto}
  .sv-desc{margin-left:auto!important;margin-right:auto!important}
  .sv-actions,.sv-eq{justify-content:center}
  .sv-intro{gap:1.5rem}
}
@media (max-width:640px){
  .sv-actions .sv-btn{width:100%}
  .sv-features{gap:.6rem}
  .sv-card{display:grid;grid-template-columns:64px minmax(0,1fr);column-gap:.9rem;align-content:start}
  .sv-card:hover{transform:none}
  .sv-cover{grid-row:span 2;width:64px;height:64px;align-items:center;justify-content:center;padding:0}
  .sv-cover span{display:none}
  .sv-card h3{margin:.1rem 0 .3rem}
  .sv-card p{margin:0}
  /* swipeable shelf */
  .sv-gallery{display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;
    margin:0 calc(-1 * clamp(1.1rem,4vw,2rem));padding:.25rem 14vw 1rem}
  .sv-gallery::-webkit-scrollbar{display:none}
  .sv-gallery>div{flex:0 0 72vw;max-width:280px;scroll-snap-align:center}
  .sv-hint{display:block;text-align:center;color:var(--muted);font-size:.78rem}
}
@media (prefers-reduced-motion:reduce){
  .sv-eq i{animation:none}
  .sv-root *{transition:none!important}
}

/* ── Dynamic release info ───────────────────────────────────────────────── */
/* Skeleton shimmer */
@keyframes sv-shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
.sv-skel{border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,.07) 25%,rgba(255,255,255,.13) 50%,rgba(255,255,255,.07) 75%);
  background-size:800px 100%;animation:sv-shimmer 1.4s infinite linear}
/* Stale badge */
.sv-stale{display:inline-flex;align-items:center;gap:.35rem;font-size:.72rem;color:var(--muted);
  background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:999px;
  padding:.2rem .65rem;margin-left:.5rem;vertical-align:middle}
/* What's New block */
.sv-whatsnew{margin-top:1.75rem;padding:1.25rem 1.4rem;background:rgba(5,9,18,.55);
  border:1px solid var(--line);border-radius:18px}
.sv-whatsnew-head{display:flex;align-items:center;gap:.5rem;font-size:.75rem;font-weight:700;
  letter-spacing:.12em;text-transform:uppercase;color:var(--cyan);margin-bottom:.9rem}
.sv-whatsnew-body{color:var(--soft);font-size:.875rem;line-height:1.75;white-space:pre-wrap;word-break:break-word}
.sv-whatsnew-body:empty::before{content:"No release notes provided.";color:var(--muted)}
/* Error / offline state inside download section */
.sv-dl-error{display:flex;align-items:flex-start;gap:.65rem;padding:.9rem 1rem;border-radius:14px;
  background:rgba(255,160,60,.07);border:1px solid rgba(255,160,60,.2);color:var(--soft);font-size:.82rem;line-height:1.6}
.sv-dl-error svg{flex-shrink:0;margin-top:2px;color:#FFA03C}
`;

// ─── Shared pieces ────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Logo that hides itself (or shows a fallback icon) if the file is missing
function Logo({ className, alt = "", size }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Music size={size / 2} color="#35D9F2" aria-hidden="true" />;
  return (
    <img
      src={LOGO}
      alt={alt}
      width={size}
      height={size}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function Phone({ src, alt, eager = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="sv-phone">
      <div className="sv-screen">
        {src && !failed ? (
          <img
            src={src}
            alt={alt}
            width="720"
            height="1600"
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <Music size={34} color="#35D9F2" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

// Primary download action — url always defaults to the permanent latest URL.
function DownloadButton({ label, iconSize = 18, url }) {
  const { download } = svaraConfig;
  const href = url || download.path;
  if (!download.available) {
    return (
      <button type="button" disabled className="sv-btn sv-btn-soon">
        <Clock size={iconSize} />
        Coming Soon
      </button>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="sv-btn sv-btn-primary">
      <Download size={iconSize} />
      {label}
    </a>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function SvaraNav({ onBack }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    scrollToId(id);
    setMobileOpen(false);
  };

  const links = NAV_LINKS.map((link) => (
    <button key={link.id} type="button" className="sv-link" onClick={() => go(link.id)}>
      {link.label}
    </button>
  ));

  const back = (
    <button type="button" className="sv-link" onClick={onBack} aria-label="Back to portfolio">
      <ArrowLeft size={14} />
      Portfolio
    </button>
  );

  const cta = (
    <a
      href={svaraConfig.download.path}
      target="_blank"
      rel="noopener noreferrer"
      className="sv-btn sv-btn-primary sv-nav-cta"
      onClick={() => setMobileOpen(false)}
    >
      <Download size={15} />
      Download
    </a>
  );

  return (
    <header className={`sv-header${scrolled || mobileOpen ? " is-solid" : ""}`}>
      <div className="sv-wrap sv-bar">
        <button type="button" className="sv-brand" onClick={() => go("svara-home")} aria-label="SVARA — go to top">
          <Logo size={38} />
          SVARA
        </button>

        <nav className="sv-links" aria-label="Page navigation">
          {links}
          {back}
          {cta}
        </nav>

        <button
          type="button"
          className="sv-menu-btn"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="sv-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <nav className="sv-wrap sv-drawer-in" aria-label="Mobile navigation">
              {links}
              {back}
              {cta}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const { name, tagline, description, download } = svaraConfig;
  const release = useSvaraRelease();
  const shots = getShots();
  const find = (key, i) => shots.find((s) => s.key === key) || shots[i];
  const front = find("player", 0);
  const left = find("library", 1);
  const right = find("playlist", 2);

  // Build version badge text from live data, fall back gracefully while loading
  const versionText = release.version
    ? `${release.version}${release.date ? ` · Released ${release.date}` : ""}${download.minAndroid ? ` · ${download.minAndroid}` : ""}`
    : release.status === "loading"
    ? "Loading release info…"
    : download.minAndroid || "";

  return (
    <section id="svara-home" className="sv-hero">
      <div className="sv-wrap sv-hero-grid">
        <div>
          <Logo className="sv-hero-logo" alt="SVARA application logo" size={92} />
          <h1 className="sv-title sv-grad">{name}</h1>
          <p className="sv-tagline">{tagline}</p>
          <p className="sv-desc">{description}</p>

          <div className="sv-actions">
            <DownloadButton label="Download SVARA" />
            <button type="button" className="sv-btn sv-btn-ghost" onClick={() => scrollToId("svara-features")}>
              Explore Features
            </button>
          </div>

          <div className="sv-eq" aria-hidden="true">
            {Array.from({ length: 28 }, (_, i) => (
              <i key={i} style={{ animationDelay: `${-((i * 0.37) % 1.4)}s` }} />
            ))}
          </div>

          <p className="sv-meta">{versionText}</p>
        </div>

        <div className="sv-stage">
          {left && (
            <div className="sv-left">
              <Phone src={left.src} alt={`${name} ${left.title} screen`} />
            </div>
          )}
          {right && (
            <div className="sv-right">
              <Phone src={right.src} alt={`${name} ${right.title} screen`} />
            </div>
          )}
          <div className="sv-front">
            <Phone src={front?.src} alt={front ? `${name} ${front.title} screen` : ""} eager />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Introduction ─────────────────────────────────────────────────────────────
function AboutSection() {
  const { about } = svaraConfig;
  const paragraphs = Array.isArray(about) ? about : [about];

  return (
    <section id="svara-about" className="sv-wrap sv-section">
      <Reveal className="sv-intro">
        <h2 className="sv-h2">
          About <span className="sv-grad">SVARA</span>
        </h2>
        <div>
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function Features() {
  return (
    <section id="svara-features" className="sv-wrap sv-section">
      <Reveal className="sv-head">
        <h2 className="sv-h2">Everything You Need. Nothing You Don't.</h2>
        <p className="sv-sub">Enjoy your music with a clean, intuitive and seamless listening experience.</p>
      </Reveal>

      <div className="sv-features">
        {svaraConfig.features.map((f, i) => {
          const Icon = featureIcons[f.icon] || Music;
          return (
            <Reveal key={f.title} delay={(i % 4) * 0.06}>
              <article className="sv-card">
                <div className="sv-cover" style={{ background: COVERS[i % COVERS.length] }} aria-hidden="true">
                  <Icon size={30} />
                  <span>
                    {[14, 26, 34, 20, 28, 12].map((h, n) => (
                      <i key={n} style={{ height: h }} />
                    ))}
                  </span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

// ─── Screenshots ──────────────────────────────────────────────────────────────
function Screenshots() {
  const { name } = svaraConfig;
  const shots = getShots();

  return (
    <section id="svara-screenshots" className="sv-wrap sv-section">
      <Reveal className="sv-head">
        <h2 className="sv-h2">Experience SVARA</h2>
        <p className="sv-sub">Take a closer look at your music experience.</p>
      </Reveal>

      {shots.length > 0 ? (
        <>
          <div className="sv-gallery">
            {shots.map((shot, i) => (
              <Reveal key={shot.src} delay={i * 0.08} className="sv-shot">
                <figure style={{ margin: 0 }}>
                  <Phone src={shot.src} alt={`${name} ${shot.title} screen`} />
                  <figcaption>
                    <strong>{shot.title}</strong>
                    {shot.text && <span>{shot.text}</span>}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          {shots.length > 1 && <p className="sv-hint">Swipe to see more</p>}
        </>
      ) : (
        <p className="sv-sub" style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
          <AlertCircle size={15} />
          Screenshots pending — add paths to src/data/svaraConfig.js
        </p>
      )}
    </section>
  );
}

// ─── Download ─────────────────────────────────────────────────────────────────
function DownloadSection() {
  const { download, name } = svaraConfig;
  const release = useSvaraRelease();
  const loading = release.status === "loading";
  const hasError = release.status === "error";

  // Skeleton pill for a single loading fact
  function Skel({ w = 80 }) {
    return <span className="sv-skel" style={{ display: "inline-block", width: w, height: 14 }} aria-hidden="true" />;
  }

  const facts = [
    {
      icon: Tag,
      label: "Version",
      value: loading ? <Skel w={64} /> : release.version ?? "—",
    },
    {
      icon: HardDrive,
      label: "Size",
      value: loading ? <Skel w={52} /> : release.size ?? "—",
    },
    {
      icon: Clock,
      label: "Release",
      value: loading ? <Skel w={96} /> : release.date ?? "—",
    },
    {
      icon: Smartphone,
      label: "Requires",
      value: download.minAndroid,
    },
  ].filter((f) => f.value);

  return (
    <section id="svara-download" className="sv-wrap sv-section">
      <Reveal className="sv-download">
        {/* ── Left column: heading, app identity, button ── */}
        <div>
          <h2 className="sv-h2">Your Music Starts Here.</h2>
          <p className="sv-sub">
            Get {name} on your Android device and experience music your way.
          </p>

          <div className="sv-app">
            <Logo size={64} />
            <div>
              <strong>
                {name}
                {release.version && (
                  <span style={{ fontWeight: 400, color: "var(--soft)", marginLeft: ".5rem", fontSize: ".85em" }}>
                    {release.version}
                  </span>
                )}
                {release.stale && (
                  <span className="sv-stale" title="Could not refresh — showing cached information">
                    <RefreshCw size={10} />
                    cached
                  </span>
                )}
              </strong>
              <small>Music Streaming & Player · Android</small>
            </div>
          </div>

          <div className="sv-actions">
            <DownloadButton label="Download SVARA APK" iconSize={19} url={release.apkUrl} />
          </div>

          {download.available ? (
            <p className="sv-hosted">
              Hosted on{" "}
              <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
                GitHub Releases
              </a>
              .
            </p>
          ) : (
            <p className="sv-hosted">The APK will be available here when the release is ready.</p>
          )}

          {/* What's New */}
          {(loading || release.notes) && (
            <div className="sv-whatsnew">
              <p className="sv-whatsnew-head">
                <Sparkles size={13} />
                What's New
              </p>
              {loading ? (
                <div style={{ display: "flex", flexDirection: "column", gap: ".6rem" }}>
                  {[90, 75, 82, 60].map((w, i) => (
                    <span key={i} className="sv-skel" style={{ display: "block", width: `${w}%`, height: 12 }} aria-hidden="true" />
                  ))}
                </div>
              ) : (
                <p className="sv-whatsnew-body">{release.notes}</p>
              )}
            </div>
          )}
        </div>

        {/* ── Right column: metadata facts + install notice ── */}
        <div>
          {hasError && (
            <div className="sv-dl-error" style={{ marginBottom: "1rem" }}>
              <AlertCircle size={16} />
              <span>
                Release information could not be loaded right now. The download button still works — it always
                points to the latest published APK.
              </span>
            </div>
          )}

          <div className="sv-facts" aria-busy={loading} aria-label="Release details">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="sv-fact">
                <Icon size={16} />
                <small>{label}</small>
                <b>{value}</b>
              </div>
            ))}
          </div>

          <div className="sv-note">
            <Info size={15} />
            <p>
              SVARA is distributed outside the Google Play Store. You may need to allow installation from unknown
              sources in your Android settings before installing the APK.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="svara-faq" className="sv-wrap sv-section">
      <div className="sv-faq">
        <Reveal className="sv-head">
          <h2 className="sv-h2">Frequently Asked Questions</h2>
        </Reveal>

        {svaraConfig.faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="sv-faq-item">
              <button
                type="button"
                className="sv-faq-q"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`sv-faq-${i}`}
              >
                {item.q}
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`sv-faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: "hidden" }}
                  >
                    <p className="sv-faq-a">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── Mini-player style download bar ───────────────────────────────────────────
// Appears after the hero and steps aside near the download section and footer.
function DownloadDock() {
  const [visible, setVisible] = useState(false);
  const { name, tagline, download } = svaraConfig;

  useEffect(() => {
    const onScroll = () => {
      const target = document.getElementById("svara-download");
      const beforeDownload = target ? target.getBoundingClientRect().top > window.innerHeight : true;
      setVisible(window.scrollY > 620 && beforeDownload);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!download.available) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="sv-dock"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.25 }}
        >
          <Logo size={44} />
          <div>
            <b>{name}</b>
            <small>{tagline}</small>
          </div>
          <DownloadButton label="Download" iconSize={15} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function SvaraFooter({ onBack }) {
  const activeSocials = social.links.filter((l) => l.url);

  return (
    <footer className="sv-footer">
      <div className="sv-wrap">
        <div className="sv-brand">
          <Logo size={38} />
          SVARA
        </div>
        <p className="sv-sub" style={{ margin: "0 auto" }}>
          Your Music. Uninterrupted.
        </p>

        <div className="sv-socials">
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
                className="sv-social"
              >
                <Icon size={17} />
              </a>
            );
          })}
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Portfolio website"
            title="Portfolio"
            className="sv-social"
          >
            <ExternalLink size={17} />
          </a>
        </div>

        <button type="button" className="sv-link" onClick={onBack}>
          <ArrowLeft size={14} />
          Back to portfolio
        </button>

        <p className="sv-copy" style={{ marginTop: "1rem" }}>
          © 2027 SVARA. Made with ❤️ by{" "}
          <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
            Ashish Maurya
          </a>
          .
        </p>
      </div>
    </footer>
  );
}

// ─── Page root ────────────────────────────────────────────────────────────────
export default function SvaraPage({ onBack }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="sv-root">
        <style>{styles}</style>
        <SvaraNav onBack={onBack} />

        <main>
          <Hero />
          <AboutSection />
          <Features />
          <Screenshots />
          <DownloadSection />
          <FAQ />
        </main>

        <SvaraFooter onBack={onBack} />
        <DownloadDock />
      </div>
    </MotionConfig>
  );
}