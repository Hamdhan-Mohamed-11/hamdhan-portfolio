import { capabilities, skills } from "../data/profile";

export function Skills() {
  return (
    <section id="skills" className="section bg-night text-white">
      <div className="wrap">
        <h2 className="section-title">What I can build for you</h2>
        <p className="mt-4 max-w-[38rem] text-lg text-white/70">Each of these comes from a project on this page.</p>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c.title} className="bg-night p-6 md:p-8">
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="mt-2 text-white/70">{c.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.group}>
              <h3 className="border-b border-white/15 pb-3 text-lg font-semibold text-[#9cc3df]">{g.group}</h3>
              <ul className="mt-4 space-y-1.5 text-white/85">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
