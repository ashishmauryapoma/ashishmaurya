import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, GitFork, Star, BookOpen } from "lucide-react";
import { useGithubData } from "../hooks/useGithubData.js";
import { useMotion } from "../hooks/useMotion.js";
import { getSocialIcon } from "../utils/BrandIcons.jsx";
import { getGithubProfileUrl, getGithubUsername, hasText } from "../utils/helpers.js";
import SectionHeader from "./SectionHeader.jsx";

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-2xl font-semibold text-ink">{value}</p>
        <p className="font-mono text-xs text-muted">{label}</p>
      </div>
    </div>
  );
}

function Fallback({ username, url, reason }) {
  const Icon = getSocialIcon("github");
  return (
    <div className="card flex flex-col items-start gap-4 p-8">
      <Icon size={28} className="text-accent" />
      <p className="text-muted">{reason}</p>
      {hasText(url) && (
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          {username ? `View @${username} on GitHub` : "Open GitHub"} <ExternalLink size={16} />
        </a>
      )}
    </div>
  );
}

export default function GitHub() {
  const { reveal, hover } = useMotion();
  const username = getGithubUsername();
  const profileUrl = getGithubProfileUrl();
  const { status, user, repos } = useGithubData(username);
  const [chartFailed, setChartFailed] = useState(false);

  return (
    <section id="github" className="section" aria-labelledby="github-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="github"
          title="Open source & activity"
          subtitle={username ? `Live public data for @${username}.` : undefined}
        />

        {!username && (
          <motion.div {...reveal()}>
            <Fallback
              reason="Add your GitHub username in src/data/social.js to show your repositories and contribution graph here."
              url=""
            />
          </motion.div>
        )}

        {username && status === "loading" && (
          <div className="grid gap-4 sm:grid-cols-2" aria-busy="true" aria-label="Loading GitHub data">
            {[0, 1].map((i) => (
              <div key={i} className="card h-24 animate-pulse" />
            ))}
          </div>
        )}

        {username && status === "error" && (
          <Fallback
            username={username}
            url={profileUrl}
            reason="GitHub data could not be loaded right now (the API may be rate-limited or offline). You can still visit the profile directly."
          />
        )}

        {username && status === "ready" && user && (
          <div className="space-y-8">
            {/* Stats row: public repo count + profile link (followers removed) */}
            <motion.div {...reveal()} className="grid gap-4 sm:grid-cols-2">
              <Stat icon={BookOpen} label="Public repositories" value={user.publicRepos} />
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex items-center justify-between gap-4 p-5 transition hover:border-accent/50 hover:shadow-glow"
              >
                <span>
                  <span className="block text-lg font-semibold text-ink">@{user.login}</span>
                  <span className="font-mono text-xs text-muted">Open profile</span>
                </span>
                <ExternalLink size={18} className="text-accent" />
              </a>
            </motion.div>

            {!chartFailed && (
              <motion.div {...reveal(0.05)} className="card overflow-x-auto p-5">
                <p className="mb-3 font-mono text-xs text-muted">Contribution graph</p>
                <img
                  src={`https://ghchart.rshah.org/10B981/${encodeURIComponent(username)}`}
                  alt={`GitHub contribution graph for ${username}`}
                  loading="lazy"
                  decoding="async"
                  onError={() => setChartFailed(true)}
                  className="min-w-[640px] w-full"
                />
              </motion.div>
            )}

            {/* Repository highlights — only repos matching projects.js github URLs */}
            {repos.length > 0 && (
              <div>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  Repository highlights
                </h3>
                <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {repos.map((r, i) => (
                    <motion.li key={r.id} {...reveal(i * 0.04)} whileHover={hover ? { y: -4 } : undefined}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card flex h-full flex-col p-5 transition hover:border-accent/50 hover:shadow-glow"
                      >
                        <span className="font-mono text-sm text-accent">{r.name}</span>
                        <span className="mt-2 flex-1 text-sm text-muted">
                          {hasText(r.description) ? r.description : "No description."}
                        </span>
                        <span className="mt-4 flex items-center gap-4 font-mono text-xs text-muted">
                          {r.language && <span className="text-accent2">{r.language}</span>}
                          <span className="inline-flex items-center gap-1">
                            <Star size={13} /> {r.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork size={13} /> {r.forks}
                          </span>
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Clean empty state when no project repos are available yet */}
            {repos.length === 0 && (
              <motion.div {...reveal(0.08)}>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  Repository highlights
                </h3>
                <p className="rounded-xl border border-dashed border-white/15 p-6 font-mono text-xs leading-relaxed text-muted">
                  Add a <span className="text-accent">github</span> URL to each project in{" "}
                  <span className="text-accent">src/data/projects.js</span> to display repository cards here.
                </p>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
