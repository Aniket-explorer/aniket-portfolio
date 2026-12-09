import { useState } from "react";
import TechIcon from "./TechIcon";

const tones = [
  "from-cyan-300/25 via-[#0c1424] to-indigo-400/20",
  "from-indigo-300/20 via-[#0c1424] to-cyan-300/15",
  "from-teal-300/20 via-[#0c1424] to-sky-400/15",
  "from-sky-300/20 via-[#0c1424] to-violet-400/15",
];

export default function ProjectPreview({ project, index = 0 }) {
  const src = typeof project.image === "string" ? project.image.trim() : "";
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-black/30">
        <img
          src={src}
          alt={`${project.title} preview`}
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  const marks = (project.technologies || []).slice(0, 3);

  return (
    <div
      className={`relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${tones[index % tones.length]}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="relative flex h-full flex-col justify-between p-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-100/80">
          {project.category || "Project"}
        </p>
        <p className="max-w-[16rem] text-xl font-semibold tracking-tight text-white">
          {project.title}
        </p>
        {marks.length ? (
          <ul className="flex flex-wrap gap-2">
            {marks.map((tech) => (
              <li
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-[11px] text-slate-100"
              >
                <TechIcon name={tech} className="h-3.5 w-3.5 text-cyan-200" />
                {tech}
              </li>
            ))}
          </ul>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
