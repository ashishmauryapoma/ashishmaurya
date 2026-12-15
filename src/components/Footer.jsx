import { ArrowUp } from "lucide-react";
import { siteConfig } from "../config/siteConfig.js";
import { profile } from "../data/profile.js";
import { getSocialIcon } from "../utils/BrandIcons.jsx";
import { getVisibleSocialLinks } from "../utils/helpers.js";

export default function Footer() {
  const { logo, footer } = siteConfig;
  const socials = getVisibleSocialLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-bg/80 backdrop-blur">
      <div className="container-x flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-mono text-base text-ink">
            {logo.text}
            <span className="text-accent">{logo.suffix}</span>
          </p>
          <p className="mt-1 text-xs text-muted">
            {footer.showYear && `© ${year} ${profile.fullName.startsWith("TODO") ? profile.name : profile.fullName}. `}
            {footer.text}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map((s) => {
            const Icon = getSocialIcon(s.icon);
            return (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted transition hover:text-accent"
              >
                <Icon size={18} />
              </a>
            );
          })}
          {footer.showBackToTop && (
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Back to top"
              className="glass ml-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted transition hover:border-accent/50 hover:text-accent"
            >
              <ArrowUp size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
