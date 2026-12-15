import { motion } from "framer-motion";
import { MapPin, Target, Trophy, Sparkles } from "lucide-react";
import { about } from "../data/about.js";
import { profile } from "../data/profile.js";
import { siteConfig } from "../config/siteConfig.js";
import { useMotion } from "../hooks/useMotion.js";
import { hasText, isPlaceholderText } from "../utils/helpers.js";
import SectionHeader from "./SectionHeader.jsx";
import Terminal from "./Terminal.jsx";

function InfoCard({ icon: Icon, title, children, delay = 0 }) {
  const { reveal, hover } = useMotion();
  return (
    <motion.div
      {...reveal(delay)}
      whileHover={hover ? { y: -4 } : undefined}
      className="card p-6 transition-shadow hover:shadow-glow"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <Icon size={18} />
        </span>
        <h3 className="text-base font-semibold text-ink">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

export default function About() {
  const { reveal } = useMotion();
  const intro = about.introduction.filter(hasText);
  const hasPlaceholder = intro.some(isPlaceholderText);

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container-x">
        <SectionHeader eyebrow="about" title={about.heading} />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <motion.div {...reveal()} className="space-y-5 lg:col-span-3">
            {intro.map((p, i) => (
              <p
                key={i}
                className={`text-base leading-relaxed sm:text-lg ${
                  isPlaceholderText(p) ? "text-muted/70 italic" : "text-ink/90"
                }`}
              >
                {p}
              </p>
            ))}

            {hasText(profile.location) && (
              <p className="flex items-center gap-2 font-mono text-sm text-muted">
                <MapPin size={16} className="text-accent" /> {profile.location}
              </p>
            )}

            {about.interests.length > 0 && (
              <div className="pt-2">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">Interests</h3>
                <ul className="flex flex-wrap gap-2">
                  {about.interests.map((i) => (
                    <li key={i} className="chip">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {about.journey.length > 0 && (
              <div className="pt-4">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">Developer journey</h3>
                <ol className="relative space-y-6 border-l border-white/[0.08] pl-6">
                  {about.journey.map((j, idx) => (
                    <li key={idx} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-glow" aria-hidden="true" />
                      {hasText(j.period) && <p className="font-mono text-xs text-accent">{j.period}</p>}
                      <p className="mt-1 font-medium text-ink">{j.title}</p>
                      {hasText(j.description) && <p className="mt-1 text-sm text-muted">{j.description}</p>}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </motion.div>

          <div className="space-y-5 lg:col-span-2">
            {about.learningGoals.length > 0 && (
              <InfoCard icon={Target} title="Currently learning" delay={0.05}>
                <ul className="space-y-2 text-sm text-muted">
                  {about.learningGoals.map((g) => (
                    <li key={g} className="flex gap-2">
                      <Sparkles size={14} className="mt-1 shrink-0 text-accent2" /> {g}
                    </li>
                  ))}
                </ul>
              </InfoCard>
            )}

            {about.achievements.length > 0 && (
              <InfoCard icon={Trophy} title="Achievements" delay={0.1}>
                <ul className="space-y-3 text-sm">
                  {about.achievements.map((a, idx) => (
                    <li key={idx} className="flex items-baseline justify-between gap-3">
                      <span className="text-ink/90">{a.title}</span>
                      {hasText(a.year) && <span className="font-mono text-xs text-muted">{a.year}</span>}
                    </li>
                  ))}
                </ul>
              </InfoCard>
            )}

            {hasPlaceholder && (
              <p className="rounded-xl border border-dashed border-white/15 p-4 font-mono text-xs leading-relaxed text-muted">
                Placeholder content — edit <span className="text-accent">src/data/about.js</span> to add your story,
                interests, learning goals and achievements.
              </p>
            )}
          </div>
        </div>

        {siteConfig.terminal.enabled && (
          <motion.div {...reveal(0.1)} className="mx-auto mt-16 max-w-3xl">
            <Terminal />
          </motion.div>
        )}
      </div>
    </section>
  );
}
