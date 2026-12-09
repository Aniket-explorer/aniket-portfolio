import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiFileText, FiMail, FiPhone } from "react-icons/fi";
import portfolioData from "../data/portfolio-data";

export function getContactLinks() {
  const { profile } = portfolioData;
  const links = [];

  if (profile.github) {
    links.push({
      label: "GitHub",
      value: profile.githubLabel || profile.github,
      href: profile.github,
      icon: FaGithub,
      external: true,
    });
  }

  if (profile.linkedin) {
    links.push({
      label: "LinkedIn",
      value: profile.linkedinLabel || profile.linkedin,
      href: profile.linkedin,
      icon: FaLinkedinIn,
      external: true,
    });
  }

  if (profile.email) {
    links.push({
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: FiMail,
      external: false,
    });
  }

  if (profile.phone) {
    links.push({
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
      icon: FiPhone,
      external: false,
    });
  }

  if (profile.resume) {
    const fileName = profile.resume.split("/").pop() || "resume.pdf";
    links.push({
      label: profile.resumeLabel || "Resume",
      value: "Download PDF",
      href: profile.resume,
      icon: FiFileText,
      external: false,
      download: fileName,
    });
  }

  return links;
}

export default function SocialLinks({
  include = ["GitHub", "LinkedIn", "Email", "Resume"],
  className = "",
}) {
  const links = getContactLinks().filter((link) => include.includes(link.label));

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <li key={link.label}>
            <a
              href={link.href}
              aria-label={
                link.download
                  ? `Download ${link.label} PDF`
                  : link.external
                    ? `${link.label} (opens in a new tab)`
                    : link.label
              }
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              download={link.download || undefined}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-white"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
