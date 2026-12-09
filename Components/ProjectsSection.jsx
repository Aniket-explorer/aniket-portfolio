import { FiExternalLink, FiGithub } from "react-icons/fi";
import portfolioData from "../data/portfolio-data";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { TechList } from "./TechIcon";

function linkHref(value) {
  return typeof value === "string" ? value.trim() : "";
}

export default function ProjectsSection() {
  const projects = portfolioData.projects.filter((project) => project.enabled !== false);

  return (
    <section id="projects" className="section-block">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Integration systems, product platforms, and full stack applications."
        />

        <div className="grid items-stretch gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const github = linkHref(project.links?.github);
            const live = linkHref(project.links?.live);

            return (
              <Reveal key={project.id} delay={(index % 2) * 0.04} className="h-full">
                <article className="group surface-card relative flex h-full flex-col overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_18px_40px_-28px_rgba(103,232,249,0.7)] sm:p-6">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/0 to-transparent transition duration-300 group-hover:via-cyan-300/80" />
                  <ProjectPreview project={project} index={index} />
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {project.category ? (
                      <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-slate-300">
                        {project.category}
                      </span>
                    ) : null}
                    {project.featured ? (
                      <span className="rounded-full bg-cyan-300/15 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-cyan-100">
                        Featured
                      </span>
                    ) : null}
                    {project.status ? (
                      <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-amber-100">
                        {project.status}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>
                  {project.period ? (
                    <p className="mt-2 font-mono text-xs text-slate-400">{project.period}</p>
                  ) : null}
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {project.description}
                  </p>

                  {project.highlights?.length ? (
                    <ul className="mt-4 flex-1 space-y-2 text-sm leading-relaxed text-slate-300">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex-1" />
                  )}

                  <TechList items={project.technologies} className="mt-5" />

                  {github || live ? (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {github ? (
                        <a
                          href={github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost px-4 py-2 text-xs"
                        >
                          <FiGithub className="h-4 w-4" aria-hidden="true" />
                          GitHub
                        </a>
                      ) : null}
                      {live ? (
                        <a
                          href={live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost px-4 py-2 text-xs"
                        >
                          <FiExternalLink className="h-4 w-4" aria-hidden="true" />
                          Live
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
