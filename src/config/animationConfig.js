// ============================================================================
// animationConfig.js — global animation switches.
// Animations are also automatically reduced when the visitor's system has
// "prefers-reduced-motion" enabled (see src/hooks/useMotion.js).
// ============================================================================

export const animationConfig = {
  enabled: true, // master switch: false = no animations at all
  speed: 1, // 1 = normal, 0.5 = twice as fast, 2 = twice as slow
  hoverEffects: true, // lift / glow on cards and buttons
  scrollEffects: true, // fade-in-on-scroll for sections
  scrollOnce: true, // play scroll animations only the first time
  typingSpeedMs: 18, // terminal typing effect speed (ms per character)
};
