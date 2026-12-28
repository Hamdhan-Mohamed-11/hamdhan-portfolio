/** Slow-drifting blurred colour fields behind a section, like the glow in the original tutorial. */
export function Backdrop({ variant = "hero" }: { variant?: "hero" | "side" }) {
  if (variant === "side") {
    return (
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="glow -left-40 top-1/4 size-[34rem] bg-glow-a" style={{ animation: "drift-b 26s ease-in-out infinite alternate" }} />
      </div>
    );
  }
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="glow -right-32 -top-24 size-[38rem] bg-glow-a" style={{ animation: "drift-a 22s ease-in-out infinite alternate" }} />
      <div className="glow -left-48 top-1/3 size-[30rem] bg-glow-b" style={{ animation: "drift-b 28s ease-in-out infinite alternate" }} />
      <div
        className="absolute inset-0 opacity-[0.5] dark:opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(circle, color-mix(in oklab, var(--color-slate) 35%, transparent) 1px, transparent 1.2px)",
          backgroundSize: "26px 26px",
          maskImage: "radial-gradient(ellipse 70% 60% at 60% 30%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 60% 30%, #000 20%, transparent 75%)",
        }}
      />
    </div>
  );
}
