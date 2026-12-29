import type { ReactNode } from "react";
import { education, experience, profile, projects, skills } from "../data/profile";
import { GitHubIcon, GlobeIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from "../components/Icons";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-section">
      <h2>
        <span className="cv-mark" aria-hidden="true">◆</span> {title}
      </h2>
      {children}
    </section>
  );
}

const strip = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function CV() {
  // The CV keeps its own order: final-year and academic work first, then client sites.
  const cvOrder = ["gym", "fluento", "waypoint", "clinicconnect", "airacare", "eduxoria", "rivo", "pick-a-book", "quiz-night", "project-100", "seeker"];
  const rank = (slug: string) => (cvOrder.indexOf(slug) + 1 || 99);
  const cvProjects = projects.filter((p) => p.cv).sort((a, b) => rank(a.slug) - rank(b.slug));

  return (
    <>
      <div className="cv-toolbar">
        <a href="/">Back to portfolio</a>
        <span className="cv-actions">
          <a href="/Hamdhan-Mohamed-Ameen-CV.pdf" download>Download PDF</a>
          <button onClick={() => window.print()}>Print</button>
        </span>
      </div>

      <article className="cv-page">
        <header className="cv-head">
          <h1>{profile.name}</h1>
          <p className="cv-role">{profile.role}</p>
          <ul className="cv-contact">
            <li><PinIcon className="cv-ico" />{profile.location}</li>
            <li><MailIcon className="cv-ico" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><PhoneIcon className="cv-ico" /><a href={profile.phoneHref}>{profile.phone}</a></li>
            <li><GlobeIcon className="cv-ico" /><a href={profile.website}>{profile.websiteLabel}</a></li>
          </ul>
          <ul className="cv-contact">
            <li><LinkedInIcon className="cv-ico" /><a href={profile.linkedin}>{profile.linkedinLabel}</a></li>
            <li><GitHubIcon className="cv-ico" /><a href={profile.github}>{profile.githubLabel}</a></li>
          </ul>
        </header>

        <Section title="Summary">
          <p>{profile.summaryCv}</p>
        </Section>

        <Section title="Experience">
          {experience.map((job) => (
            <div className="cv-entry" key={job.company}>
              <p className="cv-title">
                {job.role.split(",")[0]}, {job.company} <span className="cv-date">{job.period}</span>
              </p>
              <p className="cv-sub">{job.location}</p>
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Projects">
          {cvProjects.map((p) => (
            <div className="cv-entry" key={p.slug}>
              <p className="cv-title">
                {p.name} <span className="cv-date">{p.status ? `${p.period} (${p.status.split(",")[0]})` : p.period}</span>
              </p>
              <p className="cv-sub">
                {p.kind === "Client work" ? "Client project" : p.kind === "Academic" ? "Academic project" : p.kind === "Hackathon" ? "Hackathon project" : "Personal project"}: {p.stack.join(", ")}
              </p>
              {(p.live || p.repo) && (
                <p className="cv-links">
                  {p.live && <a href={p.live}>{strip(p.live)}</a>}
                  {p.live && p.repo && "   "}
                  {p.repo && <a href={p.repo}>{strip(p.repo)}</a>}
                </p>
              )}
              <ul>
                {p.points.slice(0, 2).map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Education">
          {education.map((e) => (
            <div className="cv-entry cv-entry-tight" key={e.title}>
              <p className="cv-title">
                {e.title} <span className="cv-date">{e.period}</span>
              </p>
              <p className="cv-sub">
                {e.place}
                {"grade" in e && e.grade ? `, ${e.grade}` : ""}
              </p>
            </div>
          ))}
        </Section>

        <Section title="Technical skills">
          <table className="cv-skills">
            <tbody>
              {skills.map((g) => (
                <tr key={g.group}>
                  <th scope="row">{g.group}</th>
                  <td>{g.items.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

      </article>
    </>
  );
}
