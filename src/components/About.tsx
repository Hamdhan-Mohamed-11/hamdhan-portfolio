import { profile } from "../data/profile";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-12 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-16">
        <div>
          <h2 className="section-title">About me</h2>
          <div className="mt-8 max-w-[40rem] space-y-5 text-lg">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <dl className="self-end divide-y divide-line border-y border-line">
          {profile.facts.map((f) => (
            <div key={f.label} className="flex justify-between gap-4 py-4">
              <dt className="text-slate">{f.label}</dt>
              <dd className="text-right font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
