import { education } from "../data/profile";

export function Education() {
  return (
    <section id="education" className="section">
      <div className="wrap grid gap-10 md:grid-cols-[16rem_1fr] md:gap-16">
        <h2 className="section-title">Education</h2>
        <ol className="divide-y divide-line border-y border-line">
          {education.map((e) => (
            <li key={e.title} className="grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <h3 className="text-xl font-semibold">{e.title}</h3>
                <p className="text-slate">{e.place}</p>
                {e.note && <p className="mt-2 text-[0.975rem]">{e.note}</p>}
              </div>
              <p className="text-sm font-medium text-steel sm:pt-1.5 sm:text-right">{e.period}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
