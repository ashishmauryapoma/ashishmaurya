import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { profile } from "../data/profile.js";
import { useMotion } from "../hooks/useMotion.js";
import { getSocialIcon } from "../utils/BrandIcons.jsx";
import { getVisibleSocialLinks, hasText, isValidEmail } from "../utils/helpers.js";
import SectionHeader from "./SectionHeader.jsx";

const ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT || "").trim();
const EMPTY = { name: "", email: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!isValidEmail(v.email)) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-xs text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const { reveal, hover } = useMotion();
  const socials = getVisibleSocialLinks();
  const hasEmail = hasText(profile.email);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  // idle | sending | sent | failed | mailto
  const [status, setStatus] = useState("idle");

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      return;
    }

    // No form service configured → never pretend the message was sent.
    if (!ENDPOINT) {
      if (hasEmail) {
        const body = `${values.message}\n\n— ${values.name} (${values.email})`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
        setStatus("mailto");
      } else {
        setStatus("failed");
      }
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || data.errors) throw new Error("Request failed");
      setStatus("sent");
      setValues(EMPTY);
    } catch {
      setStatus("failed");
    }
  };

  const failedMessage = ENDPOINT
    ? "Something went wrong and your message was not sent. Please try again or contact me directly."
    : "The contact form is not connected to a sending service yet, and no email address is configured. Add VITE_FORM_ENDPOINT or your email (see PERSONALIZATION_GUIDE.md).";

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container-x">
        <SectionHeader
          eyebrow="contact"
          title="Get in touch"
          subtitle="Have a project, question or opportunity in mind? Send a message."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <motion.div {...reveal()} className="space-y-4 lg:col-span-2">
            {hasEmail && (
              <a
                href={`mailto:${profile.email}`}
                className="card flex items-center gap-4 p-5 transition hover:border-accent/50 hover:shadow-glow"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-muted">Email</span>
                  <span className="block truncate text-ink">{profile.email}</span>
                </span>
              </a>
            )}

            {socials.map((s) => {
              const Icon = getSocialIcon(s.icon);
              return (
                <motion.a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={hover ? { x: 4 } : undefined}
                  className="card flex items-center gap-4 p-5 transition hover:border-accent/50 hover:shadow-glow"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs text-muted">{s.label}</span>
                    <span className="block truncate text-sm text-ink/90">{s.url.replace(/^https?:\/\//, "")}</span>
                  </span>
                </motion.a>
              );
            })}

            {!hasEmail && socials.length === 0 && (
              <p className="rounded-card border border-dashed border-white/15 p-5 font-mono text-xs leading-relaxed text-muted">
                Placeholder — add your email in <span className="text-accent">src/data/profile.js</span> and your
                links in <span className="text-accent">src/data/social.js</span>.
              </p>
            )}
          </motion.div>

          <motion.form
            {...reveal(0.08)}
            onSubmit={onSubmit}
            noValidate
            className="card space-y-5 p-6 sm:p-8 lg:col-span-3"
            aria-label="Contact form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="cf-name" label="Name" error={errors.name}>
                <input
                  id="cf-name"
                  className="field"
                  value={values.name}
                  onChange={set("name")}
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "cf-name-error" : undefined}
                />
              </Field>
              <Field id="cf-email" label="Email" error={errors.email}>
                <input
                  id="cf-email"
                  type="email"
                  className="field"
                  value={values.email}
                  onChange={set("email")}
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "cf-email-error" : undefined}
                />
              </Field>
            </div>
            <Field id="cf-subject" label="Subject" error={errors.subject}>
              <input
                id="cf-subject"
                className="field"
                value={values.subject}
                onChange={set("subject")}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "cf-subject-error" : undefined}
              />
            </Field>
            <Field id="cf-message" label="Message" error={errors.message}>
              <textarea
                id="cf-message"
                rows={6}
                className="field resize-y"
                value={values.message}
                onChange={set("message")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "cf-message-error" : undefined}
              />
            </Field>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn-primary" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}
                <Send size={16} />
              </button>
              {!ENDPOINT && hasEmail && (
                <p className="font-mono text-[11px] text-muted">Opens your email app to send.</p>
              )}
            </div>

            <div aria-live="polite" className="min-h-[1.5rem]">
              {status === "sent" && (
                <p className="flex items-start gap-2 text-sm text-accent">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" /> Thanks! Your message was sent.
                </p>
              )}
              {status === "mailto" && (
                <p className="flex items-start gap-2 text-sm text-accent2">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" /> Your email app should now be open with the
                  message ready. Nothing is sent until you press send there.
                </p>
              )}
              {status === "failed" && (
                <p className="flex items-start gap-2 text-sm text-red-400" role="alert">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" /> {failedMessage}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
