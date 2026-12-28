import { experience } from "../data/profile";

export function Experience() {
  return (
    <section id="experience" className="section bg-surface">
      <div className="wrap">
        <h2 className="section-title">Experience</h2>
        <ol className="mt-12 space-y-12">
          {experience.map((job) => (
            <li key={job.company} className="grid gap-4 md:grid-cols-[14rem_1fr] md:gap-12">
              <div>
                <p className="font-medium text-steel">{job.period}</p>
                <p className="text-sm text-slate">{job.location}</p>
              </div>
              <div className="relative border-l-2 border-steel-soft pl-6 md:pl-8">
                <span className="absolute -left-[7px] top-2 size-3 rounded-full bg-steel ring-4 ring-surface" aria-hidden="true" />
                <h3 className="text-2xl font-semibold md:text-3xl">{job.company}</h3>
                <p className="mt-1 text-slate">{job.role}</p>
                <ul className="mt-6 max-w-[42rem] space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-steel">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
