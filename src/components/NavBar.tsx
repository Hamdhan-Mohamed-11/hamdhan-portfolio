import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "../data/profile";
import { CloseIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MenuIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open ? "bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Main">
        <a href="#top" className="font-display text-lg font-bold tracking-tight" onClick={() => setOpen(false)}>
          Hamdhan<span className="text-steel">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`relative rounded-full px-3 py-1.5 text-[0.95rem] transition-colors ${
                  active === l.id ? "text-ink" : "text-slate hover:text-ink"
                }`}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-steel-soft" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2 text-slate hover:text-ink">
            <GitHubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2 text-slate hover:text-ink">
            <LinkedInIcon />
          </a>
          <a href="/cv.html" target="_blank" className="btn btn-primary ml-2 !py-2">
            <DownloadIcon /> CV
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
        <ThemeToggle />
        <button className="rounded-md p-2" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          {open ? <CloseIcon className="size-6" /> : <MenuIcon />}
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="wrap flex flex-col py-3">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block py-2.5 font-display text-xl">
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 pb-2 pt-3">
                <a href="/cv.html" target="_blank" className="btn btn-primary">
                  <DownloadIcon /> Download CV
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 text-slate">
                  <GitHubIcon />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 text-slate">
                  <LinkedInIcon />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
