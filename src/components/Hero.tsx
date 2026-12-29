import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "../data/profile";
import { Backdrop } from "./Backdrop";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";

/** Typewriter that cycles through phrases, like the original tutorial's banner. */
function useTypewriter(words: string[], reduced: boolean | null) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduced ? words[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) {
      const t = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setText(words[(index + 1) % words.length]);
      }, 2800);
      return () => clearTimeout(t);
    }
    const full = words[index % words.length];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 350;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduced]);

  return text;
}

const shipped = ["AiraCare", "Rivo", "Freair", "Rivon Lanka", "Rover", "Fluento", "SEEKER", "Pick a Book", "Project 100", "ClinicConnect"];

export function Hero() {
  const reduced = useReducedMotion();
  const typed = useTypewriter(profile.roles, reduced);
  const [first, ...rest] = profile.name.split(" ");

  const rise = (delay: number) => ({
    initial: { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 md:pt-32">
      <Backdrop />
      <div className="wrap grid items-end gap-10 md:grid-cols-[1fr_auto] md:gap-12 lg:items-stretch">
        <div className="relative z-10 min-w-0">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-slate"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-tint-moss opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-tint-moss" />
            </span>
            {profile.available}
          </motion.p>

          <h1 className="font-display text-[clamp(3.25rem,10vw,8.25rem)] md:text-[clamp(3.5rem,8vw,7.5rem)] font-[720] leading-[0.9] tracking-[-0.045em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" {...rise(0.15)}>
                {first}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block text-steel" {...rise(0.27)}>
                {rest.join(" ")}
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mt-8 max-w-xl"
          >
            <p className="text-xl leading-snug md:text-2xl">
              {profile.role} in {profile.location.split(",")[0]}.
              <br />
              I build{" "}
              <span className="font-semibold text-steel-deep" aria-live="off">
                {typed}
                <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-pulse bg-steel" aria-hidden="true" />
              </span>
            </p>
            <span className="sr-only">I build {profile.roles.join(", ")}.</span>
            <p className="mt-4 text-slate">{profile.intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                See my projects
              </a>
              <a href="/cv.html" target="_blank" className="btn btn-ghost">
                <DownloadIcon /> Download CV
              </a>
              <div className="ml-1 flex items-center gap-1 text-slate">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2 hover:text-ink">
                  <GitHubIcon />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2 hover:text-ink">
                  <LinkedInIcon />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-full p-2 hover:text-ink">
                  <MailIcon />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <figure className="float-y relative mx-auto w-[min(82vw,22rem)] md:w-[18rem] lg:flex lg:w-[26rem] xl:w-[29rem]">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[6/7] w-full overflow-hidden rounded-t-full rounded-b-3xl bg-steel-soft lg:aspect-auto lg:min-h-[34rem]"
          >
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="size-full object-cover object-[50%_20%]" width={960} height={1440} />
          </motion.div>
          <figcaption className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-night px-4 py-2 text-sm text-white shadow-lg ring-1 ring-white/10">
            <PinIcon className="size-4" /> {profile.location}
          </figcaption>
        </figure>
      </div>

      <div className="wrap mt-20 md:mt-24">
        <div className="flex flex-col gap-3 border-t border-line pt-6 pb-2 sm:flex-row sm:items-baseline sm:gap-8">
          <p className="shrink-0 text-sm text-slate">Built and shipped</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 font-display text-lg font-semibold text-ink/70">
            {shipped.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
