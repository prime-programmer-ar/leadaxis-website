"use client";

import dynamic from "next/dynamic";
import {
  CheckCircle2,
  LineChart,
  PhoneCall,
  Shield,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TiltCard } from "@/components/ui/TiltCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { LogoMarquee } from "@/components/ui/LogoMarquee";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { HeroSceneFallback } from "@/components/three/HeroScene";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => <HeroSceneFallback /> },
);

const MODELS = [
  {
    icon: PhoneCall,
    title: "Pay-Per-Call",
    description: "Connect with high-intent callers and pay for qualified conversations that reach your team.",
  },
  {
    icon: Target,
    title: "Cost-Per-Lead",
    description: "Acquire validated inquiries with clear qualification rules and transparent lead scoring.",
  },
  {
    icon: TrendingUp,
    title: "Cost-Per-Acquisition",
    description: "Align spend to downstream outcomes so media investment tracks closer to real growth.",
  },
  {
    icon: Zap,
    title: "Programmatic RTB",
    description: "Scale display, native, in-app, and CTV demand with brand-safe, measurable inventory.",
  },
];

const VERTICALS = [
  {
    title: "Insurance",
    chips: ["Medicare", "ACA", "Health", "Auto", "Final Expense"],
    copy: "Regulated-vertical expertise with consent-aware intake and quality controls built for enrollment and policy funnels.",
  },
  {
    title: "Home Services",
    chips: ["Pest Control", "Plumbing", "Electricians", "HVAC", "Roofing"],
    copy: "Geo-precise, schedule-aware campaigns that prioritize bookable intent over raw inquiry volume.",
  },
];

const STACK = [
  {
    icon: LineChart,
    title: "DSP / SSP Platform",
    description: "Unified buying and supply tooling designed for paced, accountable programmatic delivery.",
  },
  {
    icon: Shield,
    title: "Brand Safety",
    description: "Pre-bid filters, IVT controls, and inventory scoring that protect spend quality.",
  },
  {
    icon: Users,
    title: "PMPs & Analytics",
    description: "Private marketplace packaging with reporting that clarifies what actually moved outcomes.",
  },
];

const COMPLIANCE_CHIPS = [
  "Consent Management",
  "Fraud Controls",
  "Call Routing",
  "Dynamic Number Pools",
  "Attribution Tracking",
  "Audit Trails",
  "Quality Assurance",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[100svh] overflow-hidden bg-lx-ink text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--lx-gradient-dark)" }}
        />
        <div className="absolute inset-0 opacity-80">
          <HeroScene />
        </div>
        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-28 pt-28 sm:px-6 lg:px-8">
          <Reveal>
            <span className="mb-5 inline-flex rounded-full border border-lx-cyan/30 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-lx-cyan">
              Performance Marketing · Programmatic Intelligence
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Turn calls, leads, and programmatic demand into{" "}
              <span className="lx-gradient-text">predictable growth</span>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-lx-slate-300 sm:text-lg">
              LeadAxis Media helps advertisers and supply partners scale qualified conversations and
              brand-safe media across Insurance and Home Services — with attribution clarity and
              compliance-aware operations.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/advertisers" size="lg">
                Partner as an Advertiser
              </Button>
              <Button href="/supply-partners" size="lg" variant="secondary">
                Become a Supply Partner
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Stat row */}
        <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: 2.4, suffix: "M+", label: "Calls Delivered*", decimals: 1 },
              { value: 860, suffix: "K+", label: "Qualified Leads*", decimals: 0 },
              { value: 28, suffix: "%", label: "Conversion Uplift*", decimals: 0 },
              { value: 140, suffix: "+", label: "Active Partners*", decimals: 0 },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={0.05 * i}>
                <TiltCard className="lx-glass border-white/10 bg-white/5 p-5">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    label={stat.label}
                  />
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <p className="mt-3 text-center text-[0.7rem] text-lx-slate-500">
            *Illustrative platform metrics for design — replace with verified LeadAxis figures before launch.
          </p>
        </div>
      </section>

      {/* What We Do */}
      <Section>
        <SectionHeading
          eyebrow="What We Do"
          title="Performance models built for accountable growth"
          description="Whether you buy outcomes or monetize premium inventory, LeadAxis Media connects demand and supply with measurable precision."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MODELS.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <TiltCard className="h-full border-lx-navy-700/10 bg-white text-lx-navy-900 shadow-sm">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-lx-indigo to-lx-cyan text-white">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-500">{item.description}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Verticals */}
      <Section dark className="overflow-hidden">
        <SectionHeading
          eyebrow="Our Verticals"
          title="Specialized where intent is highest"
          description="Deep focus in Insurance and Home Services — two categories where qualification, timing, and compliance determine real ROI."
          light
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {VERTICALS.map((v, i) => (
            <Reveal key={v.title} delay={0.08 * i}>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-lx-navy-800/70 p-8">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-40"
                  style={{
                    background:
                      i === 0
                        ? "radial-gradient(circle, #4C5FF2, transparent 70%)"
                        : "radial-gradient(circle, #35D6E0, transparent 70%)",
                  }}
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-lx-slate-300">{v.copy}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {v.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-lx-slate-300"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
                <Button href="/verticals" variant="secondary" size="sm" className="mt-6">
                  Learn More
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Programmatic Excellence */}
      <Section className="overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 h-40 -translate-y-1/2 opacity-30"
          aria-hidden="true"
        >
          <svg viewBox="0 0 1200 160" className="h-full w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#4C5FF2" />
                <stop offset="100%" stopColor="#35D6E0" />
              </linearGradient>
            </defs>
            <path
              d="M0 100 C150 40, 300 140, 450 80 S750 20, 900 90 1050 130, 1200 70"
              fill="none"
              stroke="url(#wave)"
              strokeWidth="3"
              opacity="0.5"
            />
          </svg>
        </div>
        <SectionHeading
          eyebrow="Programmatic Excellence"
          title="Enterprise-grade buying and supply intelligence"
          description="A stack designed for brand safety, measurable delivery, and private marketplace precision."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {STACK.map((item, i) => (
            <Reveal key={item.title} delay={0.06 * i}>
              <TiltCard className="h-full border-lx-navy-700/10 bg-white text-lx-navy-900 shadow-sm">
                <item.icon className="mb-4 h-6 w-6 text-lx-indigo" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-lx-slate-500">{item.description}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/programmatic">Explore Our Stack</Button>
        </div>
      </Section>

      {/* Compliance strip */}
      <Section dark>
        <SectionHeading
          eyebrow="Technology & Compliance"
          title="Controls that travel with every campaign"
          light
        />
        <div className="flex flex-wrap justify-center gap-3">
          {COMPLIANCE_CHIPS.map((chip, i) => (
            <Reveal key={chip} delay={0.04 * i}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-lx-slate-300">
                <CheckCircle2 className="h-4 w-4 text-lx-cyan" aria-hidden="true" />
                {chip}
              </span>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Trust band */}
      <Section dark className="bg-lx-ink">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-lx-amber/40 bg-lx-amber/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-lx-amber">
            Top-Ranked Growth Company*
          </span>
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Built for partners who measure every dollar
          </h2>
          <p className="mt-4 text-lx-slate-300">
            Replace this badge and copy with LeadAxis&apos;s verified recognition once available. Until
            then, it remains illustrative placeholder art.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" size="lg">
              Book a Strategy Call
            </Button>
            <Button href="/case-studies" size="lg" variant="secondary">
              View Case Studies
            </Button>
          </div>
        </div>
        <div className="mt-16">
          <LogoMarquee />
        </div>
      </Section>
    </>
  );
}
