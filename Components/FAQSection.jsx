import { useState } from "react";
import portfolioData from "../data/portfolio-data";
import SectionHeading from "./SectionHeading";

export default function FAQSection() {
  const items = portfolioData.faq ?? [];
  const [openIndex, setOpenIndex] = useState(0);

  if (!items.length) return null;

  return (
    <section id="faq" className="section-block">
      <div className="section-shell">
        <SectionHeading eyebrow="FAQ" title="Questions" />
        <div className="space-y-3">
          {items.map((item, index) => {
            const open = openIndex === index;
            return (
              <article key={item.question} className="surface-card overflow-hidden">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  <span className="text-base font-medium text-white">{item.question}</span>
                  <span className="font-mono text-cyan-200" aria-hidden="true">
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open ? (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-300">{item.answer}</p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
