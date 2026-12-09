import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import portfolioData from "../data/portfolio-data";

export default function Header() {
  const { profile, navigation } = portfolioData;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = navigation.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [navigation]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const menu = document.getElementById("mobile-menu");
    const button = document.getElementById("menu-button");
    const focusable = menu
      ? [...menu.querySelectorAll("a, button")].filter((node) => !node.hasAttribute("disabled"))
      : [];
    focusable[0]?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        button?.focus();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const linkClass = (href) => {
    const id = href.replace("#", "");
    const isActive = active === id;
    return `rounded-full px-3 py-2 text-sm transition ${
      isActive
        ? "bg-cyan-300/10 text-cyan-100"
        : "text-slate-300 hover:bg-white/5 hover:text-white"
    }`;
  };

  return (
    <header className="sticky top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-cyan-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>
      <div className="border-b border-white/10 bg-[#070a12]/85 backdrop-blur-xl">
      <div className="section-shell flex h-[4.25rem] items-center justify-between gap-4">
        <a href="#hero" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 font-mono text-sm text-cyan-100">
            {profile.initials}
          </span>
          <span className="truncate text-sm font-medium tracking-tight text-white sm:text-base">
            {profile.name}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={linkClass(item.href)}
              aria-current={active === item.href.replace("#", "") ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {profile.resume ? (
            <a
              href={profile.resume}
              download={profile.resume.split("/").pop()}
              aria-label="Download resume PDF"
              className="btn-solid hidden px-4 py-2 md:inline-flex"
            >
              {profile.resumeLabel || "Resume"}
            </a>
          ) : null}
          <button
            type="button"
            id="menu-button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <FiX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FiMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-[4.25rem] z-40 overflow-y-auto border-t border-white/10 bg-[#070a12] px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-xl px-3 py-3 text-base text-slate-100 hover:bg-white/5"
                  aria-current={active === item.href.replace("#", "") ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {profile.resume ? (
            <a
              href={profile.resume}
              download={profile.resume.split("/").pop()}
              aria-label="Download resume PDF"
              className="btn-solid mt-3 w-full"
              onClick={() => setOpen(false)}
            >
              {profile.resumeLabel || "Resume"}
            </a>
          ) : null}
        </nav>
      ) : null}
    </header>
  );
}
