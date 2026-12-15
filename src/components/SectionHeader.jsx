import { motion } from "framer-motion";
import { useMotion } from "../hooks/useMotion.js";
import { hasText } from "../utils/helpers.js";

// Reusable eyebrow + title + subtitle block used by every section.
export default function SectionHeader({ eyebrow, title, subtitle }) {
  const { reveal } = useMotion();
  return (
    <motion.div {...reveal()} className="mb-12 sm:mb-16">
      <p className="eyebrow">{`// ${eyebrow}`}</p>
      <h2 id={`${eyebrow}-title`} className="section-title">{title}</h2>
      {hasText(subtitle) && <p className="section-sub">{subtitle}</p>}
    </motion.div>
  );
}
