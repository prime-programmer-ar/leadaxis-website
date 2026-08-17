"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type LegalSection = {
  id: string;
  title: string;
  body: string[];
};

type LegalDocumentProps = {
  title: string;
  updatedLabel: string;
  counselNote: string;
  sections: LegalSection[];
};

export function LegalDocument({ title, updatedLabel, counselNote, sections }: LegalDocumentProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lx-indigo">Legal</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-lx-navy-900 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-lx-slate-500">{updatedLabel}</p>
        <div
          role="note"
          className="mt-6 rounded-xl border border-lx-amber/40 bg-lx-amber/10 px-4 py-3 text-sm leading-relaxed text-lx-navy-900"
        >
          <strong className="font-semibold">Counsel review required:</strong> {counselNote}
        </div>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav
          aria-label="On this page"
          className="hidden lg:block"
        >
          <div className="sticky top-28 rounded-2xl border border-lx-navy-700/10 bg-white p-4 shadow-sm">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-lx-slate-500">
              On this page
            </p>
            <ul className="space-y-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={cn(
                      "block rounded-lg px-3 py-2 text-sm transition",
                      activeId === section.id
                        ? "bg-lx-fog font-medium text-lx-indigo"
                        : "text-lx-slate-500 hover:bg-lx-fog hover:text-lx-navy-900",
                    )}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="space-y-10">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 rounded-2xl border border-lx-navy-700/10 bg-white p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-semibold text-lx-navy-900">
                {section.title}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-lx-slate-500 sm:text-base">
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>
                    <span className="mr-2 inline-block rounded bg-lx-amber/15 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-lx-indigo-700">
                      Placeholder
                    </span>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
