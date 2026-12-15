import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navigation } from "../data/navigation.js";
import { siteConfig } from "../config/siteConfig.js";
import { useActiveSection } from "../hooks/useActiveSection.js";
import { useScrolled } from "../hooks/useScrolled.js";
import { useMotion } from "../hooks/useMotion.js";
import { cn } from "../utils/helpers.js";

export default function Navbar() {
  const { enabled } = useMotion();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  const links = useMemo(
    () => navigation.filter((n) => n.id === "home" || siteConfig.sections[n.id] !== false),
    []
  );
  const active = useActiveSection(links.map((l) => l.id));

  // Lock body scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: enabled ? "smooth" : "auto", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }
  };

  const { logo, navigation: navCfg } = siteConfig;
  const blurred = navCfg.blurOnScroll && (scrolled || open);

  return (
    <header
      className={cn(
        "top-0 z-50 w-full transition-all duration-300",
        navCfg.sticky ? "fixed" : "absolute",
        blurred ? "border-b border-white/[0.08] bg-bg/70 backdrop-blur-xl" : "border-b border-transparent"
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
        <a
          href="#home"
          onClick={(e) => go(e, "home")}
          className="font-mono text-lg font-medium tracking-tight text-ink"
          aria-label={`${logo.text}${logo.suffix} — back to top`}
        >
          {logo.text}
          <span className="text-accent">{logo.suffix}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => go(e, l.id)}
                aria-current={active === l.id ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm transition-colors",
                  active === l.id ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {l.label}
                {active === l.id && (
                  <motion.span
                    layoutId={enabled ? "nav-indicator" : undefined}
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-accent shadow-glow"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={enabled ? { opacity: 0, height: 0 } : false}
            animate={{ opacity: 1, height: "auto" }}
            exit={enabled ? { opacity: 0, height: 0 } : { opacity: 0 }}
            transition={{ duration: enabled ? 0.25 : 0 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="container-x flex flex-col gap-1 pb-6 pt-2">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => go(e, l.id)}
                    aria-current={active === l.id ? "page" : undefined}
                    className={cn(
                      "flex min-h-[48px] items-center rounded-xl px-4 text-base transition-colors",
                      active === l.id ? "bg-accent/10 text-accent" : "text-muted hover:text-ink"
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
