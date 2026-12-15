import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "../config/siteConfig.js";
import { animationConfig } from "../config/animationConfig.js";
import { profile } from "../data/profile.js";
import { about } from "../data/about.js";
import { skills } from "../data/skills.js";
import { projects } from "../data/projects.js";
import { getVisibleSocialLinks, hasText, isPlaceholderText } from "../utils/helpers.js";
import { useMotion } from "../hooks/useMotion.js";

// All output is built from the data files — nothing personal is hardcoded here.
const clean = (v) => (hasText(v) && !isPlaceholderText(v) ? v : null);

const COMMANDS = {
  help: () => [
    "Available commands:",
    "  help       show this list",
    "  about      who I am",
    "  skills     my tech stack",
    "  projects   things I have built",
    "  contact    how to reach me",
    "  clear      clear the screen",
  ],
  about: () => {
    const lines = [`${profile.name} — ${profile.title}`, profile.tagline];
    if (hasText(profile.location)) lines.push(`Location: ${profile.location}`);
    const intro = about.introduction.filter((p) => !isPlaceholderText(p));
    if (!intro.length) lines.push("(About details not filled in yet — see src/data/about.js)");
    else lines.push(...intro);
    return lines;
  },
  skills: () => {
    const groups = skills.filter((g) => g.items.length);
    if (!groups.length) return ["No skills added yet — edit src/data/skills.js."];
    return groups.map((g) => `${g.category}: ${g.items.map((s) => s.name).join(", ")}`);
  },
  projects: () => {
    const real = projects.filter((p) => !p.isPlaceholder);
    if (!real.length) return ["No projects added yet — edit src/data/projects.js."];
    return real.map((p) => `• ${p.name}${p.status ? ` [${p.status}]` : ""} — ${p.description}`);
  },
  contact: () => {
    const lines = [];
    if (clean(profile.email)) lines.push(`Email:    ${profile.email}`);
    getVisibleSocialLinks().forEach((s) => lines.push(`${s.label.padEnd(9)} ${s.url}`));
    return lines.length ? lines : ["No contact details added yet — edit src/data/profile.js and social.js."];
  },
};

function TypedLines({ lines, onDone, instant }) {
  const [shown, setShown] = useState(instant ? lines.join("\n").length : 0);
  const text = lines.join("\n");

  useEffect(() => {
    if (instant) {
      onDone?.();
      return;
    }
    // Type quickly in chunks so long outputs do not feel slow.
    const chunk = Math.max(1, Math.ceil(text.length / 160));
    const id = setInterval(() => {
      setShown((n) => {
        const next = Math.min(text.length, n + chunk);
        if (next >= text.length) clearInterval(id);
        return next;
      });
    }, animationConfig.typingSpeedMs);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (shown >= text.length) onDone?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  return <pre className="m-0 whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-muted">{text.slice(0, shown)}</pre>;
}

export default function Terminal() {
  const { enabled } = useMotion();
  const prompt = siteConfig.terminal.prompt;
  const [history, setHistory] = useState([
    { id: 0, type: "out", lines: [`Welcome. Type "help" to see available commands.`] },
  ]);
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const [busy, setBusy] = useState(false);
  const idRef = useRef(1);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history, busy]);

  const run = useCallback(
    (raw) => {
      const cmd = raw.trim().toLowerCase();
      const entries = [{ id: idRef.current++, type: "in", text: raw }];
      if (!cmd) {
        setHistory((h) => [...h, ...entries]);
        return;
      }
      setCmdHistory((h) => [...h, raw]);
      setCursor(-1);

      if (cmd === "clear") {
        setHistory([]);
        return;
      }
      const handler = COMMANDS[cmd];
      const lines = handler ? handler() : [`command not found: ${cmd}. Try "help".`];
      entries.push({ id: idRef.current++, type: "out", lines, typed: true });
      setHistory((h) => [...h, ...entries]);
      setBusy(enabled);
    },
    [enabled]
  );

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      if (busy) return;
      run(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!cmdHistory.length) return;
      const next = cursor === -1 ? cmdHistory.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === -1) return;
      const next = cursor + 1;
      if (next >= cmdHistory.length) {
        setCursor(-1);
        setInput("");
      } else {
        setCursor(next);
        setInput(cmdHistory[next]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  };

  if (!siteConfig.terminal.enabled) return null;

  return (
    <div className="card overflow-hidden shadow-glow" role="region" aria-label="Interactive terminal">
      <div className="flex items-center gap-2 border-b border-white/[0.08] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/70" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-amber-400/70" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-accent/70" aria-hidden="true" />
        <span className="ml-3 truncate font-mono text-xs text-muted">terminal</span>
      </div>

      <div
        ref={scrollRef}
        className="thin-scroll h-72 cursor-text overflow-y-auto px-4 py-4 sm:h-80"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((entry, i) =>
          entry.type === "in" ? (
            <p key={entry.id} className="m-0 break-words font-mono text-[13px] leading-relaxed text-ink">
              <span className="text-accent">{prompt}</span> {entry.text}
            </p>
          ) : (
            <TypedLines
              key={entry.id}
              lines={entry.lines}
              instant={!enabled || i !== history.length - 1}
              onDone={i === history.length - 1 ? () => setBusy(false) : undefined}
            />
          )
        )}

        <label className="mt-1 flex items-center gap-2 font-mono text-[13px]">
          <span className="shrink-0 text-accent" aria-hidden="true">
            {prompt}
          </span>
          <span className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              disabled={busy}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              aria-label="Terminal command input"
              className="w-full bg-transparent text-ink caret-accent outline-none disabled:opacity-60"
            />
          </span>
        </label>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-white/[0.08] px-4 py-3">
        {["help", "about", "skills", "projects", "contact", "clear"].map((c) => (
          <button
            key={c}
            type="button"
            disabled={busy}
            onClick={() => {
              run(c);
              inputRef.current?.focus({ preventScroll: true });
            }}
            className="chip min-h-[32px] transition hover:border-accent/50 hover:text-accent disabled:opacity-50"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
