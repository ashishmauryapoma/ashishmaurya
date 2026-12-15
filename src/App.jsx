import { lazy, Suspense } from "react";
import Background from "./components/Background.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { siteConfig } from "./config/siteConfig.js";

// GitHub section talks to an external API, so load it lazily.
const GitHub = lazy(() => import("./components/GitHub.jsx"));

export default function App() {
  const { sections } = siteConfig;
  return (
    <div className="relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Background />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        {sections.about && <About />}
        {sections.skills && <Skills />}
        {sections.projects && <Projects />}
        {sections.education && <Education />}
        {sections.github && (
          <Suspense fallback={<div id="github" className="section" aria-hidden="true" />}>
            <GitHub />
          </Suspense>
        )}
        {sections.contact && <Contact />}
      </main>
      <Footer />
    </div>
  );
}
