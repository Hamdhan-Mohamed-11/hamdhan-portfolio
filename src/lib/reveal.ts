import { useEffect } from "react";

/**
 * Scroll reveal: headings, cards and list items fade up as they enter the screen.
 * Works the same on phones and desktops. Elements are picked by selector so the
 * section components stay plain markup.
 */
const TARGETS = [
  "main section:not(#top) .section-title",
  "main section:not(#top) .section-title + p",
  "#about .space-y-5 > p",
  "#about dl > div",
  "#experience ol > li",
  "#projects li > button",
  "#skills ul > li",
  "#skills .grid > div",
  "#education ol > li",
  "#contact form",
  "#contact .wrap > div > *",
].join(",");

export function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(TARGETS)];
    if (!("IntersectionObserver" in window)) return;

    els.forEach((el) => {
      const siblings = el.parentElement ? [...el.parentElement.children] : [el];
      el.style.setProperty("--reveal-delay", `${(siblings.indexOf(el) % 4) * 90}ms`);
      el.setAttribute("data-reveal", "");
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
