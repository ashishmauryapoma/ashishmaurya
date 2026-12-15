import { motion } from "framer-motion";
import { skills, skillsIntro, skillsEmptyMessage } from "../data/skills.js";
import { useMotion } from "../hooks/useMotion.js";
import { getTechIcon } from "../utils/BrandIcons.jsx";
import { hasText } from "../utils/helpers.js";
import SectionHeader from "./SectionHeader.jsx";

function SkillBadge({ skill, index }) {
  const { enabled, hover, dur } = useMotion();
  const Icon = getTechIcon(skill.icon);
  return (
    <motion.li
      initial={enabled ? { opacity: 0, scale: 0.9 } : false}
      whileInView={enabled ? { opacity: 1, scale: 1 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: dur(0.35), delay: Math.min(index * 0.04, 0.4) }}
      whileHover={hover ? { y: -3 } : undefined}
      className="group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-sm text-ink/90 transition hover:border-accent/50 hover:bg-accent/[0.06] hover:shadow-glow"
    >
      <Icon size={16} className="text-accent transition group-hover:scale-110" />
      <span>{skill.name}</span>
      {hasText(skill.level) && <span className="font-mono text-[11px] text-muted">· {skill.level}</span>}
    </motion.li>
  );
}

export default function Skills() {
  const { reveal, hover } = useMotion();
  const groups = skills.filter((g) => g.items && g.items.length > 0);

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container-x">
        <SectionHeader eyebrow="skills" title="Tech stack" subtitle={skillsIntro} />

        {groups.length === 0 ? (
          <motion.p
            {...reveal()}
            className="rounded-card border border-dashed border-white/15 p-8 text-center font-mono text-sm text-muted"
          >
            {skillsEmptyMessage}
          </motion.p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {groups.map((group, gi) => {
              const HeaderIcon = getTechIcon(group.icon);
              return (
                <motion.div
                  key={group.category}
                  {...reveal(gi * 0.05)}
                  whileHover={hover ? { y: -3 } : undefined}
                  className="card p-6 transition-shadow hover:shadow-glow"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <HeaderIcon size={18} />
                    </span>
                    <h3 className="font-semibold text-ink">{group.category}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2.5">
                    {group.items.map((s, i) => (
                      <SkillBadge key={s.name} skill={s} index={i} />
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
