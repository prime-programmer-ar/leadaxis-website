import type { Metadata } from "next";
import {
  BadgeCheck,
  Check,
  Headphones,
  PhoneCall,
  Route,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal } from "@/components/motion/Reveal";
import { FlowDiagram } from "@/components/ui/FlowDiagram";
import { AdvertiserForm } from "@/components/forms/AdvertiserForm";

export const metadata: Metadata = {
  title: "For Advertisers",
  description:
    "Scale pay-per-call, cost-per-lead, and cost-per-acquisition campaigns with predictable CAC, compliant traffic, and clear attribution from LeadAxis Media.",
};

const WHY_PARTNER = [
  {
    icon: Target,
    title: "Predictable CAC",
    description:
      "Pacing, bid controls, and qualification rules that keep acquisition costs aligned to your unit economics.",
  },
  {
    icon: ShieldCheck,
    title: "Compliant Traffic",
    description:
      "Consent-aware intake, TCPA-conscious workflows, and documented audit trails built for regulated verticals.",
  },
  {
    icon: TrendingUp,
    title: "Attribution Clarity",
    description:
      "Call recording, unique numbers, and lead metadata that connect media spend to downstream outcomes.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assurance",
    description:
      "Human and automated review layers that filter invalid, duplicate, and low-intent traffic before you pay.",
  },
  {
    icon: Route,
    title: "Advanced Call Routing",
    description:
      "Geo, schedule, and skill-based routing so high-intent callers reach the right agents at the right time.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "A named partner team that monitors performance, tunes creative and filters, and escalates issues fast.",
  },
];

const MODELS = [
  {
    icon: PhoneCall,
    title: "Pay-Per-Call",
    description:
      "Pay only for qualified conversations that meet your duration, geography, and intent criteria.",
    features: [
      "Dynamic number pools & call tracking",
      "Duration and IVR qualification gates",
      "Live & recorded call delivery",
      "Geo and schedule-based routing",
      "Real-time pacing and caps",
    ],
    popular: false,
  },
  {
    icon: Users,
    title: "Cost-Per-Lead",
    description:
      "Acquire validated inquiries with clear field requirements, scoring rules, and duplicate controls.",
    features: [
      "Custom qualification schemas",
      "Consent capture & timestamping",
      "Duplicate and velocity filters",
      "Lead scoring & priority queues",
      "Secure delivery via API or ping/post",
    ],
    popular: true,
  },
  {
    icon: TrendingUp,
    title: "Cost-Per-Acquisition",
    description:
      "Align media investment to booked jobs, enrollments, or policy outcomes—not just top-funnel volume.",
    features: [
      "Outcome-based billing definitions",
      "Shared conversion pixel / postback",
      "Funnel stage visibility",
      "Holdout and optimization loops",
      "Weekly performance reviews",
    ],
    popular: false,
  },
];

const FLOWS = [
  {
    title: "Insurance Campaigns",
    steps: ["Targeting", "Compliant Intake", "Call / Lead Delivery", "Attribution"],
    complianceTags: ["Consent logs", "TCPA-aware scripts", "Do-not-call sync", "State filters"],
    qualityTags: ["Agent QA", "Duration gates", "Duplicate suppression", "Intent scoring"],
  },
  {
    title: "Home Services Campaigns",
    steps: ["Geo Match", "Intent Capture", "Dispatch", "Booking Confirm"],
    complianceTags: ["Service-area caps", "Schedule windows", "Disclosure language", "Opt-in proof"],
    qualityTags: ["Bookable intent", "Spam filtering", "Photo / job details", "Callback SLAs"],
  },
];

export default function AdvertisersPage() {
  return (
    <>
      <PageHeader
        dark
        eyebrow="Advertisers"
        title="Performance Marketing for Advertisers"
        description="Grow with predictable CAC, compliant traffic, and attribution clarity—across pay-per-call, cost-per-lead, and cost-per-acquisition programs tuned for Insurance and Home Services."
        primaryCta={{ href: "#start-campaign", label: "Start a Campaign" }}
        secondaryCta={{ href: "/contact", label: "Talk to Sales" }}
      />

      <Section dark>
        <SectionHeading
          eyebrow="Partnership"
          title="Why Partner With Us"
          description="Operational rigor and measurement depth that turn performance channels into a reliable growth engine."
          light
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_PARTNER.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <TiltCard className="h-full">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-lx-indigo to-lx-cyan text-white">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-300">{item.description}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Our Models"
          title="Buy the outcomes that matter"
          description="Choose the commercial model that matches your funnel maturity—each with transparent qualification rules and reporting."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {MODELS.map((model, i) => {
            const card = (
              <div
                className={
                  model.popular
                    ? "relative h-full rounded-[calc(1rem-1px)] bg-white p-7 sm:p-8"
                    : "h-full rounded-2xl border border-lx-navy-700/10 bg-white p-7 shadow-sm sm:p-8"
                }
              >
                {model.popular ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full lx-gradient-bg px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-white shadow-md">
                    Most Popular
                  </span>
                ) : null}
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lx-fog text-lx-indigo">
                  <model.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-lx-navy-900">{model.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-lx-slate-500">{model.description}</p>
                <ul className="mt-6 space-y-3">
                  {model.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-lx-navy-900">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-lx-cyan-500" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

            return (
              <Reveal key={model.title} delay={0.06 * i} className="h-full">
                {model.popular ? (
                  <div className="h-full rounded-2xl bg-gradient-to-br from-lx-indigo via-lx-indigo to-lx-cyan p-[2px] shadow-lg shadow-lx-indigo/20">
                    {card}
                  </div>
                ) : (
                  card
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section dark className="overflow-hidden">
        <SectionHeading
          eyebrow="Industry Use Cases"
          title="How campaigns move from intent to outcome"
          description="Animated flows that show how LeadAxis Media structures Insurance and Home Services programs—from targeting through attribution."
          light
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {FLOWS.map((flow, i) => (
            <Reveal key={flow.title} delay={0.08 * i}>
              <FlowDiagram
                title={flow.title}
                steps={flow.steps}
                complianceTags={flow.complianceTags}
                qualityTags={flow.qualityTags}
                gradientId={`flow-grad-${i}`}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="start-campaign">
        <SectionHeading
          eyebrow="Get Started"
          title="Start a Campaign"
          description="Tell us about your goals, geography, and compliance needs. We'll follow up with a tailored performance plan."
        />
        <div className="mx-auto max-w-2xl">
          <AdvertiserForm />
        </div>
      </Section>
    </>
  );
}
