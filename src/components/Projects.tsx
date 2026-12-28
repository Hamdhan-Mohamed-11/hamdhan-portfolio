import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects, type Project, type ProjectKind } from "../data/profile";
import { CloseIcon, ExternalIcon, GitHubIcon } from "./Icons";
import { Backdrop } from "./Backdrop";

const filters: ("All" | ProjectKind)[] = ["All", "Client work", "Full-stack", "Academic"];

const tintClass: Record<Project["tint"], string> = {
  steel: "bg-tint-steel",
  moss: "bg-tint-moss",
  clay: "bg-tint-clay",
  ink: "bg-tint-ink",
  sky: "bg-tint-sky",
  plum: "bg-tint-plum",
};

const domain = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

function TintCover({ p, inDialog }: { p: Project; inDialog?: boolean }) {
  return (
    <div className={`relative flex flex-col justify-between overflow-hidden p-6 text-white ${inDialog ? "aspect-[16/7]" : "aspect-[16/11]"} ${tintClass[p.tint]}`}>
      <div className={`flex items-start justify-between gap-3 text-sm text-white/80 ${inDialog ? "pr-12" : ""}`}>
        <span>{p.kind}</span>
        {p.status && <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-white">{p.status}</span>}
      </div>
      <p className="font-display text-[clamp(2rem,3.5vw,2.75rem)] font-[680] leading-[0.92] tracking-[-0.035em]" aria-hidden="true">
        {p.name}
      </p>
    </div>
  );
}

function BrowserBar({ url }: { url?: string }) {
  return (
    <div className="flex h-8 items-center gap-1.5 border-b border-line bg-paper px-3">
      <span className="size-2.5 rounded-full bg-[#e5675e]" />
      <span className="size-2.5 rounded-full bg-[#e9b44c]" />
      <span className="size-2.5 rounded-full bg-[#6cb36a]" />
      {url && <span className="ml-2 truncate rounded-md bg-surface px-2 py-0.5 text-[0.72rem] text-slate">{domain(url)}</span>}
    </div>
  );
}

function Phone({ src, alt, scroll, className = "" }: { src: string; alt: string; scroll?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[1.4rem] border-[5px] border-night bg-night shadow-[0_18px_40px_-18px_rgba(9,17,26,0.6)] ${className}`}>
      {scroll ? (
        <div className="max-h-[48vh] overflow-y-auto overscroll-contain rounded-[1rem]" tabIndex={0} aria-label={`${alt}, scrollable`}>
          <img src={src} alt={alt} className="block w-full" />
        </div>
      ) : (
        <div role="img" aria-label={alt} className="preview-scroll aspect-[9/19] rounded-[1rem]" style={{ backgroundImage: `url(${src})` }} />
      )}
    </div>
  );
}

/** Card visual: a scrolling screenshot in a browser frame, a still image, or a coloured cover. */
function Cover({ p }: { p: Project }) {
  if (p.preview?.type === "page") {
    return (
      <div className="relative">
        <div className="flex aspect-[16/11] flex-col overflow-hidden rounded-2xl border border-line bg-surface">
          <BrowserBar url={p.live} />
          <div role="img" aria-label={p.preview.alt} className="preview-scroll min-h-0 flex-1" style={{ backgroundImage: `url(${p.preview.src})` }} />
        </div>
        {p.mobile?.[0] && <Phone src={p.mobile[0].src} alt={p.mobile[0].alt} className="absolute -bottom-3 right-3 w-[26%]" />}
      </div>
    );
  }
  if (p.preview?.type === "art") {
    return (
      <div className={`relative overflow-hidden rounded-2xl ${tintClass[p.tint]}`}>
        <img src={p.preview.src} alt={p.preview.alt} className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]" />
        {p.status && <span className="absolute right-4 top-4 rounded-full bg-night/70 px-2.5 py-0.5 text-sm text-white">{p.status}</span>}
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl">
      <TintCover p={p} />
    </div>
  );
}

function DialogMedia({ p }: { p: Project }) {
  if (p.preview?.type === "page") {
    return (
      <figure>
        <div className={p.mobile ? "grid items-start gap-4 sm:grid-cols-[1fr_11rem]" : ""}>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <BrowserBar url={p.live} />
          <div className="max-h-[48vh] overflow-y-auto overscroll-contain" tabIndex={0} aria-label={`${p.name} page preview, scrollable`}>
            <img src={p.preview.src} alt={p.preview.alt} className="block w-full" />
          </div>
        </div>
        {p.mobile?.[0] && <Phone src={p.mobile[0].src} alt={p.mobile[0].alt} scroll className="mx-auto w-44 sm:w-full" />}
        </div>
        {p.mobile && p.mobile.length > 1 && (
          <ul className="mt-5 flex gap-4 overflow-x-auto pb-2" aria-label="More app screens">
            {p.mobile.slice(1).map((m) => (
              <li key={m.src} className="w-40 shrink-0">
                <Phone src={m.src} alt={m.alt} scroll />
                <p className="mt-2 text-xs text-slate">{m.alt.split(/[:,]/)[0]}</p>
              </li>
            ))}
          </ul>
        )}
        <figcaption className="mt-2 text-center text-xs text-slate">{p.mobile ? "Scroll inside the frames to see more of the site and the app." : "Scroll inside the frame to see more of the page."}</figcaption>
      </figure>
    );
  }
  if (p.preview?.type === "art") {
    return <img src={p.preview.src} alt={p.preview.alt} className={`aspect-[16/8] w-full rounded-2xl object-cover ${tintClass[p.tint]}`} />;
  }
  return (
    <div className="overflow-hidden rounded-2xl">
      <TintCover p={p} inDialog />
    </div>
  );
}

function ProjectDialog({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-night/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`dlg-${p.slug}`}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-surface p-4 sm:rounded-3xl sm:p-5"
        transition={{ type: "spring", bounce: 0.12, duration: 0.5 }}
      >
        <div className="mb-3 flex justify-end">
          <button ref={closeRef} onClick={onClose} aria-label="Close" className="rounded-full p-2 text-slate hover:bg-steel-soft hover:text-ink">
            <CloseIcon />
          </button>
        </div>
        <DialogMedia p={p} />
        <div className="px-2 pb-3 pt-6 sm:px-3">
          <h3 id={`dlg-${p.slug}`} className="text-3xl font-semibold">
            {p.name}
          </h3>
          <p className="mt-2 text-lg text-slate">{p.tagline}</p>
          <p className="mt-4 text-sm text-slate">
            {p.role}, {p.period}
          </p>
          <ul className="mt-6 space-y-3">
            {p.points.map((pt) => (
              <li key={pt} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-steel">
                {pt}
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {p.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
          {(p.live || p.repo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Visit site <ExternalIcon />
                </a>
              )}
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <GitHubIcon className="size-4" /> View code
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const visible = projects.filter((p) => filter === "All" || p.kind === filter);
  const open = projects.find((p) => p.slug === openSlug) ?? null;
  const close = useCallback(() => setOpenSlug(null), []);

  return (
    <section id="projects" className="section relative isolate overflow-hidden">
      <Backdrop variant="side" />
      <div className="wrap">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="section-title">Projects</h2>
            <p className="lede mt-4">Client sites live in Sri Lanka today, full-stack builds, and university work. Hover a card to scroll through the live site, or open it for what I built and the stack behind it.</p>
          </div>
          <div role="tablist" aria-label="Filter projects" className="flex max-w-full shrink-0 gap-1 self-start overflow-x-auto rounded-full border border-line bg-surface p-1 md:self-auto">
            {filters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${filter === f ? "text-white" : "text-slate hover:text-ink"}`}
              >
                {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-steel" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </div>

          <motion.ul layout className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((p) => (
                  <motion.li
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                  >
                    <button onClick={() => setOpenSlug(p.slug)} className="group block w-full rounded-2xl text-left" aria-haspopup="dialog" aria-label={`${p.name}: open details`}>
                      <div className="transition-[transform,box-shadow] duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:shadow-[0_24px_40px_-28px_rgba(15,30,45,0.55)]">
                        <Cover p={p} />
                      </div>
                    </button>
                    <div className="mt-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <h3 className="text-xl font-semibold">
                          <button onClick={() => setOpenSlug(p.slug)} className="text-left hover:text-steel">
                            {p.name}
                          </button>
                        </h3>
                        <span className="text-sm text-slate">{p.kind}</span>
                      </div>
                      <p className="mt-1 text-[1.0625rem]">{p.tagline}</p>
                      <p className="mt-3 text-sm text-slate">{p.stack.slice(0, 4).join(", ")}</p>
                      <div className="mt-3 flex gap-4 text-sm">
                        {p.live && (
                          <a href={p.live} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1">
                            Live site <ExternalIcon className="size-3.5" />
                          </a>
                        )}
                        {p.repo && (
                          <a href={p.repo} target="_blank" rel="noreferrer" className="link">
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          <AnimatePresence>{open && <ProjectDialog key={open.slug} p={open} onClose={close} />}</AnimatePresence>
      </div>
    </section>
  );
}
