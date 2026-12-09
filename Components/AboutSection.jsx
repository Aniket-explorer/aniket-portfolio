import portfolioData from "../data/portfolio-data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function AboutSection() {
  const { about, education, certifications } = portfolioData;

  return (
    <section id="about" className="section-block">
      <div className="section-shell">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="space-y-5">
            {about.paragraphs.map((paragraph) => (
              <Reveal key={paragraph}>
                <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                  {paragraph}
                </p>
              </Reveal>
            ))}
        </div>

        <div className="space-y-4 lg:pt-2">
          <Reveal>
            <article className="surface-card p-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200">
                Education
              </p>
              <h3 className="mt-3 text-lg font-medium text-white">{education.degree}</h3>
              <p className="mt-2 text-sm text-slate-300">
                {education.school}, {education.location}
              </p>
              <p className="mt-3 font-mono text-xs text-slate-400">
                {education.period}
                {education.score ? ` · ${education.score}` : ""}
              </p>
              {education.coursework?.length ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <li
                      key={course}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </Reveal>

          {certifications?.length ? (
            <Reveal delay={0.08}>
              <article className="surface-card p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-200">
                  Certifications
                </p>
                <ul className="mt-4 space-y-4">
                  {certifications.map((item) => (
                    <li key={item.title} className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-white">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-400">{item.issuer}</p>
                      </div>
                      <p className="shrink-0 font-mono text-xs text-slate-400">{item.period}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ) : null}
        </div>
        </div>
      </div>
    </section>
  );
}
