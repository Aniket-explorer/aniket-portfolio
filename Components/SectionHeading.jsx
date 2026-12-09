import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-8 max-w-2xl md:mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-200">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
