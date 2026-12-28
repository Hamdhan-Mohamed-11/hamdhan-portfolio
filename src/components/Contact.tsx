import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Couldn't copy. Select the address and copy it instead.");
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message) {
      setError("Add your name and a message, then send again.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section bg-steel-soft/60">
      <div className="wrap grid gap-14 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="section-title">Let's work together</h2>
          <p className="lede mt-4">Hiring, or need a site or web app built? Send me a message and I'll get back to you.</p>

          <div className="mt-10">
            <a href={`mailto:${profile.email}`} className="font-display text-[clamp(1.5rem,3.2vw,2.25rem)] font-semibold text-steel-deep underline decoration-steel/30 decoration-2 underline-offset-[6px] hover:decoration-steel">
              {profile.email}
            </a>
            <div className="mt-3 flex items-center gap-3">
              <button onClick={copyEmail} className="text-sm font-medium text-slate hover:text-ink">
                {copied ? "Copied" : "Copy address"}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied" : ""}
              </span>
            </div>
          </div>

          <ul className="mt-10 space-y-3">
            <li>
              <a href={profile.phoneHref} className="inline-flex items-center gap-3 hover:text-steel">
                <PhoneIcon className="size-5 text-steel" /> {profile.phone}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-steel">
                <LinkedInIcon className="size-5 text-steel" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-steel">
                <GitHubIcon className="size-5 text-steel" /> GitHub
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl bg-surface p-6 shadow-[0_1px_0_var(--color-line),0_20px_40px_-24px_rgba(23,35,48,0.25)] md:p-8" noValidate>
          <div className="grid gap-5">
            <label className="grid gap-1.5">
              <span className="text-sm font-medium">Your name</span>
              <input name="name" autoComplete="name" required className="rounded-xl border border-line bg-paper px-4 py-3 outline-none transition-colors focus:border-steel focus:bg-surface" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-sm font-medium">Message</span>
              <textarea name="message" rows={6} required className="resize-y rounded-xl border border-line bg-paper px-4 py-3 outline-none transition-colors focus:border-steel focus:bg-surface" />
            </label>
            {error && (
              <p role="alert" className="text-sm text-[#a23b3b]">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary justify-center !py-3">
              <MailIcon className="size-4" /> Send message
            </button>
            <p className="text-center text-sm text-slate">Opens your email app with the message filled in.</p>
          </div>
        </form>
      </div>
    </section>
  );
}
