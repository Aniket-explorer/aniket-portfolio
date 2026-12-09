import portfolioData from "../data/portfolio-data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TechIcon from "./TechIcon";

export default function TechnologiesSection() {
  return (
    <section id="skills" className="section-block">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="Languages, frameworks, databases, and tools I use to build and operate software."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {portfolioData.skills.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 0.04}
              className={group.items.length > 6 ? "md:col-span-2" : ""}
            >
              <article className="surface-card h-full p-5 sm:p-6">
                <h3 className="text-lg font-medium text-white">{group.title}</h3>
                <ul
                  className={`mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 ${
                    group.items.length > 6 ? "lg:grid-cols-3 xl:grid-cols-4" : ""
                  }`}
                >
                  {group.items.map((item) => (
                    <li key={item}>
                      <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-3 py-3 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200 transition group-hover:bg-cyan-300/15 group-hover:text-white">
                          <TechIcon name={item} className="h-5 w-5" />
                        </span>
                        <span className="text-sm text-slate-100">{item}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
