// ============================================================================
// backgroundConfig.js — hero video + ambient background effects.
// Change the video URL, turn it off, or tune the overlay here. No component
// edits needed.
// ============================================================================

export const backgroundConfig = {
  hero: {
    videoEnabled: true,
    // Remote video (default). To use your own file, put it in public/videos/
    // and set e.g. "/videos/hero.mp4".
    videoUrl:
      "https://skybotsdeveloper.github.io/elite-prompts-media/assets/videos/CodeNest_Coding_Platform_0.mp4",
    // Shown while the video loads, if it fails, or when videoEnabled is false.
    posterUrl: "", // e.g. "/images/hero-poster.jpg" (optional)
    fallbackGradient:
      "radial-gradient(ellipse at 20% 10%, rgba(16,185,129,0.18), transparent 55%), radial-gradient(ellipse at 85% 30%, rgba(56,189,248,0.14), transparent 50%), #080B10",
    overlayOpacity: 0.72, // 0 (no dark layer) → 1 (fully black)
    // Skip the video on small screens to save mobile data (poster/gradient used).
    disableOnMobile: false,
    mobileBreakpointPx: 640,
    // Skip the video when the visitor has "Save-Data" turned on.
    respectSaveData: true,
  },
  ambient: {
    // Effects behind the non-hero sections.
    enabled: true,
    grid: true,
    glowOrbs: true,
    particles: true,
    particleCount: 28, // reduced automatically on mobile / reduced motion
  },
};
