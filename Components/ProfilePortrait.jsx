import { useState } from "react";
import portfolioData from "../data/portfolio-data";

export default function ProfilePortrait({ className = "" }) {
  const { profile } = portfolioData;
  const src = typeof profile.image === "string" ? profile.image.trim() : "";
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(src) && !failed;

  return (
    <div className={`relative mx-auto h-44 w-44 sm:h-52 sm:w-52 ${className}`}>
      <div
        className="absolute inset-0 rounded-[2rem] bg-[conic-gradient(from_140deg,rgba(103,232,249,0.9),transparent_38%,rgba(165,180,252,0.75),transparent_72%,rgba(103,232,249,0.9))] p-px"
        aria-hidden="true"
      >
        <div className="h-full w-full rounded-[2rem] bg-[#070a12]" />
      </div>
      <div className="absolute inset-[7px] overflow-hidden rounded-[1.6rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(103,232,249,0.16),transparent_55%),linear-gradient(180deg,#10182a,#070a12)]">
        {showPhoto ? (
          <img
            src={src}
            alt={profile.imageAlt || `Portrait of ${profile.name}`}
            className="h-full w-full object-cover object-[center_28%]"
            decoding="async"
            fetchpriority="high"
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="grid h-full place-items-center"
            role="img"
            aria-label={`${profile.name}. Initials ${profile.initials}.`}
          >
            <span className="font-mono text-5xl tracking-tight text-cyan-50" aria-hidden="true">
              {profile.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
