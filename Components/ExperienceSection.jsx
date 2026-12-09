import portfolioData from "../data/portfolio-data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { TechList } from "./TechIcon";

export default function ExperienceSection() {
  const roles = portfolioData.experience.filter((role) => role.enabled !== false);

  return (
    <section id="experience" className="section-block">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Where I have worked"
          description="Software engineering roles at Rupeek and UandWe."
        />

        <div className="relative">
          <div
            className="absolute bottom-2 left-[11px] top-2 w-px -translate-x-1/2 bg-gradient-to-b from-cyan-300/80 via-cyan-300/25 to-transparent"
            aria-hidden="true"
          />
          <div className="space-y-6">
            {roles.map((role, index) => {
            const current = /present/i.test(role.period || "");
            return (
              <Reveal key={role.id} delay={index * 0.04}>
                <div className="relative pl-10 sm:pl-12">
                  <span
                    className="absolute left-[11px] top-7 grid h-5 w-5 -translate-x-1/2 place-items-center"
                    aria-hidden="true"
                  >
                    <span className={`absolute h-5 w-5 rounded-full ${current ? "bg-cyan-300/35" : "bg-cyan-300/20"}`} />
                    <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.8)]" />
                  </span>
                  <article
                    className={`surface-card p-5 transition duration-300 sm:p-7 ${
                      current
                        ? "border-cyan-300/35 bg-cyan-300/[0.045] shadow-[0_0_0_1px_rgba(103,232,249,0.08)]"
                        : "hover:border-cyan-300/40"
                    }`}
                    aria-current={current ? "true" : undefined}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        {current ? (
                          <p className="mb-2 inline-flex rounded-full bg-cyan-300 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate-950">
                            Current role
                          </p>
                        ) : null}
                        <p className="text-sm font-medium text-cyan-100">{role.company}</p>
                        <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">
                          {role.position}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-2.5 py-1 font-mono text-xs text-cyan-100">
                          {role.period}
                        </span>
                        {role.location ? (
                          <span className="text-sm text-slate-400">{role.location}</span>
                        ) : null}
                      </div>
                    </div>
                    {role.highlights?.length ? (
                      <>
                        {current ? (
                          <h4 className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                            Technical responsibilities
                          </h4>
                        ) : null}
                        <ul className={`${current ? "mt-3" : "mt-5"} space-y-2.5 text-sm leading-relaxed text-slate-300`}>

                        {role.highlights.map((highlight) => (
                          <li key={highlight} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                        </ul>
                      </>
                    ) : null}
                    <TechList items={role.technologies} className="mt-5" />
                  </article>
                </div>
              </Reveal>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
