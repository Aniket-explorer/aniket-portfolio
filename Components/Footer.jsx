import portfolioData from "../data/portfolio-data";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();
  const { profile, footer } = portfolioData;

  return (
    <footer className="border-t border-white/10">
      <div className="section-shell flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-400">{footer.note}</p>
          <p className="mt-3 text-sm text-slate-400">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
