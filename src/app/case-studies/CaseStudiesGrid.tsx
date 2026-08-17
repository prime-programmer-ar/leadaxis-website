"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/lib/case-studies";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Insurance", "Home Services", "Programmatic"] as const;
type Filter = (typeof FILTERS)[number];

function matchesFilter(study: CaseStudy, filter: Filter) {
  if (filter === "All") return true;
  return study.vertical === filter;
}

export function CaseStudiesGrid() {
  const [filter, setFilter] = useState<Filter>("All");

  const studies = useMemo(
    () => CASE_STUDIES.filter((study) => matchesFilter(study, filter)),
    [filter],
  );

  return (
    <div>
      <div
        className="flex flex-wrap items-center justify-center gap-2"
        role="tablist"
        aria-label="Filter case studies by vertical"
      >
        {FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition",
                active
                  ? "border-transparent bg-gradient-to-r from-lx-indigo to-lx-cyan text-white shadow-sm"
                  : "border-lx-navy-700/15 bg-white text-lx-navy-900 hover:border-lx-cyan-500",
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-lx-slate-500">
        Stats shown are illustrative examples for design and storytelling — replace with verified
        LeadAxis results before launch.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {studies.map((study, i) => (
          <Reveal key={study.slug} delay={0.04 * i}>
            <article className="flex h-full flex-col rounded-2xl border border-lx-navy-700/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-lx-cyan-500/40">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-lx-indigo/20 bg-lx-fog px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-lx-indigo">
                  {study.vertical}
                </span>
                <span className="text-xs text-lx-slate-500">{study.clientType}</span>
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-lx-navy-900">
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="transition hover:text-lx-indigo"
                >
                  {study.title}
                </Link>
              </h2>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed text-lx-slate-500">
                <div>
                  <dt className="font-semibold text-lx-navy-900">Challenge</dt>
                  <dd className="mt-1">{study.challenge}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-lx-navy-900">Approach</dt>
                  <dd className="mt-1">{study.approach}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-lx-navy-900">Result</dt>
                  <dd className="mt-1">{study.result}</dd>
                </div>
              </dl>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {study.stats.slice(0, 2).map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-lx-navy-700/10 bg-lx-fog px-3 py-3 text-center"
                  >
                    <p className="font-display text-xl font-semibold text-lx-indigo">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[0.7rem] text-lx-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Link
                href={`/case-studies/${study.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-lx-indigo underline-offset-4 hover:underline"
              >
                Read full case study
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>

      {studies.length === 0 ? (
        <p className="mt-10 text-center text-sm text-lx-slate-500">
          No case studies match this filter yet.
        </p>
      ) : null}
    </div>
  );
}
