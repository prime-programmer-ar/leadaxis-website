import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";
import { SITE } from "@/lib/constants";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ResultChart } from "./ResultChart";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: study.title,
    description: `${study.clientType}: ${study.result}`,
    openGraph: {
      title: `${study.title} | ${SITE.name}`,
      description: study.result,
      url: `${SITE.url}/case-studies/${study.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`${study.vertical} · Case Study`}
        title={study.title}
        description={study.clientType}
        dark
        primaryCta={{ href: "/advertisers#start-campaign", label: "Start a Campaign" }}
        secondaryCta={{ href: "/case-studies", label: "All Case Studies" }}
      />

      <Section>
        <Link
          href="/case-studies"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-lx-indigo underline-offset-4 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to case studies
        </Link>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Narrative"
                title="What changed and why it mattered"
                align="left"
              />
              <p className="max-w-3xl text-base leading-relaxed text-lx-slate-500 sm:text-lg">
                {study.narrative}
              </p>
              <dl className="mt-8 space-y-5 text-sm leading-relaxed text-lx-slate-500">
                <div className="rounded-2xl border border-lx-navy-700/10 bg-white p-5">
                  <dt className="font-semibold text-lx-navy-900">Challenge</dt>
                  <dd className="mt-2">{study.challenge}</dd>
                </div>
                <div className="rounded-2xl border border-lx-navy-700/10 bg-white p-5">
                  <dt className="font-semibold text-lx-navy-900">Approach</dt>
                  <dd className="mt-2">{study.approach}</dd>
                </div>
                <div className="rounded-2xl border border-lx-navy-700/10 bg-white p-5">
                  <dt className="font-semibold text-lx-navy-900">Result</dt>
                  <dd className="mt-2">{study.result}</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-white/10 bg-lx-navy-900 p-6 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lx-cyan">
                Illustrative stats
              </p>
              <div className="mt-6 grid gap-4">
                {study.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5"
                  >
                    <AnimatedCounter
                      value={stat.numeric}
                      suffix={stat.suffix}
                      decimals={stat.suffix === "x" ? 1 : 0}
                      label={stat.label}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[0.7rem] text-lx-slate-500">
                Figures are illustrative examples for storytelling — replace with verified LeadAxis
                results before launch.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Result Visualization"
          title="Before vs after trend"
          description="Illustrative chart based on the case study’s sample series — not audited production data."
        />
        <Reveal>
          <div className="rounded-2xl border border-lx-navy-700/10 bg-lx-fog p-4 sm:p-6">
            <ResultChart data={study.chart} />
          </div>
        </Reveal>
      </Section>

      <Section dark className="bg-lx-ink">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Want results like this for your funnel?
          </h2>
          <p className="mt-4 text-lx-slate-300">
            Start a campaign conversation and we&apos;ll map qualification rules, capacity, and
            measurement to your goals.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/advertisers#start-campaign" size="lg">
              Start a Campaign
            </Button>
            <Button href="/contact" size="lg" variant="secondary">
              Contact Sales
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
