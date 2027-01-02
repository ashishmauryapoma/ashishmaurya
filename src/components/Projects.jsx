import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Eye, Folder, Star, X } from "lucide-react";
import { projects, projectsIntro } from "../data/projects.js";
import { useMotion } from "../hooks/useMotion.js";
import { getSocialIcon } from "../utils/BrandIcons.jsx";
import { cn, hasText } from "../utils/helpers.js";
import SectionHeader from "./SectionHeader.jsx";

// Navigate to an internal path using the same pushState mechanism as useRoute.
function navigateInternal(path) {
  window.history.pushState(null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "instant" });
}

const STATUS_STYLES = {
  completed: "text-accent border-accent/40 bg-accent/10",
  "in progress": "text-accent2 border-accent2/40 bg-accent2/10",
  planned: "text-muted border-white/15 bg-white/5",
  archived: "text-muted border-white/15 bg-white/5",
};

const statusClass = (s) => STATUS_STYLES[(s || "").toLowerCase()] || STATUS_STYLES.planned;

function Thumbnail({ project, className }) {
  const [failed, setFailed] = useState(false);
  if (!hasText(project.thumbnail) || failed) {
    return (
      <div
        className={cn("flex items-center justify-center bg-gradient-to-br from-accent/10 via-surface to-accent2/10", className)}
        aria-hidden="true"
      >
        <Folder size={36} className="text-accent/60" />
      </div>
    );
  }
  return (
    <img
      src={project.thumbnail}
      alt={project.thumbnailAlt ?? `${project.name} thumbnail`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("object-contain", className)}
    />
  );
}

function LinkButtons({ project, size = "sm" }) {
  const GitHubIcon = getSocialIcon("github");
  const base = size === "sm" ? "h-9 w-9" : "h-11 px-4 gap-2";

  // Detect internal paths (start with "/") so they use client-side navigation.
  const demoIsInternal = hasText(project.demo) && project.demo.startsWith("/");

  return (
    <div className="flex items-center gap-2">
      {hasText(project.github) && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} source code on GitHub`}
          onClick={(e) => e.stopPropagation()}
          className={cn("glass inline-flex items-center justify-center rounded-lg text-muted transition hover:border-accent/50 hover:text-accent", base)}
        >
          <GitHubIcon size={16} />
          {size !== "sm" && <span className="text-sm">Code</span>}
        </a>
      )}
      {hasText(project.demo) && (
        demoIsInternal ? (
          <button
            type="button"
            aria-label={`Explore ${project.name}`}
            onClick={(e) => { e.stopPropagation(); navigateInternal(project.demo); }}
            className={cn("glass inline-flex items-center justify-center rounded-lg text-muted transition hover:border-accent/50 hover:text-accent", base)}
          >
            <ExternalLink size={16} />
            {size !== "sm" && <span className="text-sm">Explore</span>}
          </button>
        ) : (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} live demo`}
            onClick={(e) => e.stopPropagation()}
            className={cn("glass inline-flex items-center justify-center rounded-lg text-muted transition hover:border-accent/50 hover:text-accent", base)}
          >
            <ExternalLink size={16} />
            {size !== "sm" && <span className="text-sm">Live demo</span>}
          </a>
        )
      )}
    </div>
  );
}

function Meta({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {hasText(project.status) && (
        <span className={cn("rounded-full border px-2.5 py-0.5 font-mono text-[11px]", statusClass(project.status))}>
          {project.status}
        </span>
      )}
      {project.isPlaceholder && (
        <span className="rounded-full border border-dashed border-white/20 px-2.5 py-0.5 font-mono text-[11px] text-muted">
          Placeholder
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen, featured }) {
  const { reveal, hover } = useMotion();
  const open = () => onOpen(project);
  return (
    <motion.article
      layout
      {...reveal()}
      whileHover={hover ? { y: -6 } : undefined}
      className={cn(
        "card group flex overflow-hidden transition-shadow hover:shadow-glow",
        featured ? "flex-col lg:col-span-2 lg:flex-row" : "flex-col"
      )}
    >
      <div className={cn("relative overflow-hidden", featured ? "lg:w-1/2" : "")}>
        <Thumbnail
          project={project}
          className={cn("w-full transition duration-500 group-hover:scale-105", featured ? "h-56 lg:h-auto lg:min-h-0" : "h-44")}
        />
        {project.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-bg/80 px-2.5 py-1 font-mono text-[11px] text-accent backdrop-blur">
            <Star size={12} /> Featured
          </span>
        )}
      </div>

      <div className={cn("flex flex-1 flex-col p-6", featured && "lg:w-1/2 lg:p-8 lg:justify-center")}>
        <Meta project={project} />
        <h3 className={cn("mt-3 font-semibold text-ink", featured ? "text-2xl" : "text-lg")}>{project.name}</h3>
        <p className={cn("mt-2 text-sm leading-relaxed", project.isPlaceholder ? "text-muted/70 italic" : "text-muted")}>
          {project.description}
        </p>

        {project.technologies?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((t) => (
              <li key={t} className="chip !px-2.5 !py-0.5 !text-[11px]">
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <button
            type="button"
            onClick={open}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent transition hover:gap-3"
            aria-label={`View details of ${project.name}`}
          >
            <Eye size={16} /> Details
          </button>
          <LinkButtons project={project} />
        </div>
      </div>
    </motion.article>
  );
}

// ─── Screenshot gallery — used inside ProjectModal for projects that supply
//     a `screenshotGallery` object. Other projects are completely unaffected.
function ScreenshotGallery({ gallery, projectName }) {
  const [failedSet, setFailedSet] = useState(new Set());
  const markFailed = (src) => setFailedSet((prev) => new Set([...prev, src]));

  return (
    <div className="mt-8">
      {/* Section heading */}
      <p className="eyebrow mb-1">{gallery.heading}</p>
      <p className="mb-5 text-sm text-muted">{gallery.subtitle}</p>

      {/* Phone-frame grid — 3 columns on sm+, single column stacked on mobile */}
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}
      >
        {gallery.items.map((item) => {
          const failed = failedSet.has(item.src);
          return (
            <div key={item.src} className="flex flex-col items-center gap-2">
              {/* Phone frame */}
              <div
                className="group relative w-full overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-bg transition duration-300 hover:border-accent/40 hover:shadow-glow"
                style={{ aspectRatio: "9 / 19.5" }}
              >
                {/* Top notch */}
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-2 z-10 h-2 w-12 -translate-x-1/2 rounded-full bg-black/60"
                />

                {failed ? (
                  /* Fallback placeholder — clean, no broken icon */
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-surface px-4">
                    <div className="h-10 w-10 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Folder size={20} className="text-accent/50" />
                    </div>
                    <div className="space-y-1.5 w-full">
                      {[80, 60, 70].map((w, i) => (
                        <div
                          key={i}
                          className="h-1.5 rounded-full bg-white/[0.07] mx-auto"
                          style={{ width: `${w}%` }}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    onError={() => markFailed(item.src)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                )}

                {/* Subtle overlay gradient at bottom for polish */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/30 to-transparent"
                />
              </div>

              {/* Label below frame */}
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const { enabled } = useMotion();
  const closeRef = useRef(null);

  useEffect(() => {
    const prevActive = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prevActive?.focus?.();
    };
  }, [onClose]);

  const gallery = project.screenshotGallery;

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={enabled ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      exit={enabled ? { opacity: 0 } : undefined}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={enabled ? { y: 40, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        exit={enabled ? { y: 40, opacity: 0 } : undefined}
        transition={{ duration: enabled ? 0.3 : 0 }}
        onClick={(e) => e.stopPropagation()}
        className="thin-scroll relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-white/[0.08] bg-surface p-6 shadow-glow-lg sm:rounded-3xl sm:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted transition hover:text-ink"
        >
          <X size={20} />
        </button>

        {/* App logo + title row — only shown when project supplies a logo */}
        {hasText(project.logo) ? (
          <div className="mb-4 flex items-center gap-3">
            <img
              src={project.logo}
              alt="SVARA App Logo"
              loading="eager"
              decoding="async"
              width={48}
              height={48}
              className="h-12 w-12 flex-shrink-0 rounded-xl border border-white/[0.08] object-contain"
              style={{ background: "rgba(255,255,255,0.03)" }}
            />
            <div>
              <Meta project={project} />
              <h3 id="project-modal-title" className="mt-1 pr-10 text-2xl font-semibold text-ink">
                {project.name}
              </h3>
            </div>
          </div>
        ) : (
          <>
            <Meta project={project} />
            <h3 id="project-modal-title" className="mt-3 pr-10 text-2xl font-semibold text-ink">
              {project.name}
            </h3>
          </>
        )}

        <p className="mt-3 leading-relaxed text-muted">{project.details || project.description}</p>

        {/* Screenshot gallery — rendered when screenshotGallery is populated */}
        {gallery?.items?.length > 0 && (
          <ScreenshotGallery gallery={gallery} projectName={project.name} />
        )}

        {/* Legacy flat screenshots array (other projects) */}
        {project.screenshots?.length > 0 && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.screenshots.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${project.name} screenshot ${i + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full rounded-xl border border-white/[0.08] object-cover"
              />
            ))}
          </div>
        )}

        {project.technologies?.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}

        {(hasText(project.github) || hasText(project.demo)) && (
          <div className="mt-6">
            <LinkButtons project={project} size="lg" />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const { reveal } = useMotion();
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  // Filters are built from categories and technologies actually present in the data.
  const filters = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => {
      if (hasText(p.category)) set.add(p.category);
      (p.technologies || []).forEach((t) => set.add(t));
    });
    return ["All", ...Array.from(set)];
  }, []);

  const visible = useMemo(
    () =>
      projects.filter(
        (p) => filter === "All" || p.category === filter || (p.technologies || []).includes(filter)
      ),
    [filter]
  );

  // Deep link support: /#project-<id> opens that project's details.
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#project-(.+)$/);
      if (!m) return;
      const found = projects.find((p) => p.id === decodeURIComponent(m[1]));
      if (found) setSelected(found);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const featured = visible.filter((p) => p.featured);
  const regular = visible.filter((p) => !p.featured);
  const anyPlaceholder = projects.some((p) => p.isPlaceholder);

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container-x">
        <SectionHeader eyebrow="projects" title="Selected work" subtitle={projectsIntro} />

        {filters.length > 2 && (
          <motion.div {...reveal()} className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  "chip min-h-[36px] cursor-pointer transition",
                  filter === f ? "!border-accent/60 !bg-accent/10 !text-accent" : "hover:text-ink"
                )}
              >
                {f}
              </button>
            ))}
          </motion.div>
        )}

        {visible.length === 0 ? (
          <p className="text-muted">No projects match this filter.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...featured, ...regular].map((p) => (
              <ProjectCard key={p.id} project={p} featured={p.featured} onOpen={setSelected} />
            ))}
          </div>
        )}

        {anyPlaceholder && (
          <p className="mt-8 font-mono text-xs text-muted">
            Showing placeholder projects — edit <span className="text-accent">src/data/projects.js</span> to add yours.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
