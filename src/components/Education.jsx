import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education, educationIntro } from "../data/education.js";
import { useMotion } from "../hooks/useMotion.js";
import { hasText } from "../utils/helpers.js";
import SectionHeader from "./SectionHeader.jsx";

function range(e) {
  const a = (e.startYear || "").toString().trim();
  const b = (e.endYear || "").toString().trim();
  if (a && b) return `${a} — ${b}`;
  return a || b || "";
}

export default function Education() {
  const { reveal, hover } = useMotion();
  const anyPlaceholder = education.some((e) => e.isPlaceholder);

  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container-x">
        <SectionHeader eyebrow="education" title="Background" subtitle={educationIntro} />

        <ol className="relative ml-4 space-y-8 border-l border-white/[0.08] sm:ml-6">
          {education.map((e, i) => (
            <motion.li key={`${e.institution}-${i}`} {...reveal(i * 0.05)} className="relative pl-8 sm:pl-10">
              <span
                className="absolute -left-[17px] top-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-bg text-accent shadow-glow"
                aria-hidden="true"
              >
                <GraduationCap size={15} />
              </span>
              <motion.div
                whileHover={hover ? { y: -3 } : undefined}
                className="card p-6 transition-shadow hover:shadow-glow"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-ink">{e.institution}</h3>
                  {range(e) && <span className="font-mono text-xs text-accent">{range(e)}</span>}
                </div>
                <p className="mt-1 text-sm text-ink/80">{e.course}</p>
                {hasText(e.description) && (
                  <p className={`mt-3 text-sm leading-relaxed ${e.isPlaceholder ? "italic text-muted/70" : "text-muted"}`}>
                    {e.description}
                  </p>
                )}
                {e.achievements?.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm text-muted">
                    {e.achievements.map((a) => (
                      <li key={a} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {a}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </motion.li>
          ))}
        </ol>

        {anyPlaceholder && (
          <p className="mt-8 font-mono text-xs text-muted">
            Placeholder entry — edit <span className="text-accent">src/data/education.js</span> with your real details.
          </p>
        )}
      </div>
    </section>
  );
}
