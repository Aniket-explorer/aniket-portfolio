import { useState } from "react";
import portfolioData from "../data/portfolio-data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { getContactLinks } from "./SocialLinks";

export default function ContactSection() {
  const { contact, profile } = portfolioData;
  const links = getContactLinks();
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!profile.email) {
      setStatus("Add an email address in data/portfolio-data.js to enable this form.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with this message ready to send.");
  }

  return (
    <section id="contact" className="section-block">
      <div className="section-shell">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          description={contact.description}
        />
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
        <div>
          <ul className="space-y-3">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    download={link.download || undefined}
                    aria-label={
                      link.download ? `Download ${link.label} PDF` : undefined
                    }
                    className="surface-card flex items-center gap-4 px-4 py-3 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cyan-300/10 text-cyan-100">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-[0.16em] text-slate-400">
                        {link.label}
                      </span>
                      <span className="mt-1 block truncate text-sm text-white">{link.value}</span>
                    </span>
                  </a>
                </li>
              );
            })}
            </ul>
        </div>

        <Reveal className="h-full">
          <form
            onSubmit={handleSubmit}
            className="surface-card p-5 sm:p-7"
            noValidate={false}
          >
            <div className="grid gap-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm text-slate-300">
                  {contact.form.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm text-slate-300">
                  {contact.form.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={200}
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm text-slate-300">
                  {contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  maxLength={2000}
                  className="field resize-y"
                />
              </div>
              <button type="submit" className="btn-solid w-full sm:w-auto">
                {contact.form.submitText}
              </button>
              <p className="min-h-[1.25rem] text-sm text-cyan-100" aria-live="polite">
                {status}
              </p>
            </div>
          </form>
        </Reveal>
        </div>
      </div>
    </section>
  );
}
