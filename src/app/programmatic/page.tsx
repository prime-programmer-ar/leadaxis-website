import type { Metadata } from "next";
import {
  Eye,
  Filter,
  Gauge,
  Shield,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/motion/Reveal";
import { ProgrammaticAccordions } from "./ProgrammaticAccordions";

export const metadata: Metadata = {
  title: "Enterprise Programmatic Stack",
  description:
    "LeadAxis Media DSP and SSP capabilities with brand safety, intelligent bidding, viewability controls, and performance analytics.",
};

const DSP_FEATURES = [
  "Outcome-oriented campaign setup (CPL, CPA, awareness)",
  "Audience packaging with contextual and first-party hooks",
  "Daypart, geo, and device pacing controls",
  "Creative rotation with fatigue signals",
  "Private marketplace deal activation",
  "Brand-safety and category exclusions",
  "Cross-channel buy paths (display, native, in-app, CTV)",
  "Conversion feedback ingestion from CRM and call systems",
];

const SSP_FEATURES = [
  "Open auction and preferred deal support",
  "Floor management with yield-aware recommendations",
  "Inventory packaging for premium verticals",
  "Header and server-side supply paths",
  "Buyer allowlists and blocklists",
  "Quality scoring surfaced to demand partners",
  "Transparent fee and auction reporting",
  "Supply partner health and fill diagnostics",
];

const SAFETY = [
  {
    icon: Filter,
    title: "Pre-Bid Filtering",
    description:
      "Exclude unsafe categories, domains, and apps before spend commits — protecting brand adjacency from the first bid request.",
  },
  {
    icon: ShieldAlert,
    title: "IVT Detection",
    description:
      "Layered invalid-traffic signals flag suspicious patterns so campaigns deprioritize low-integrity inventory in near real time.",
  },
  {
    icon: Eye,
    title: "Viewability Tracking",
    description:
      "Monitor in-view rates across placements and formats so optimization favors inventory that people can actually see.",
  },
  {
    icon: Shield,
    title: "Fraud Prevention",
    description:
      "Continuous monitoring for botnets, spoofed apps, and anomalous click or impression bursts across supply partners.",
  },
  {
    icon: Gauge,
    title: "Traffic Quality Scoring",
    description:
      "Composite quality scores blend engagement proxies, IVT risk, and historical conversion contribution by source.",
  },
  {
    icon: ShieldCheck,
    title: "Third-Party Verification",
    description:
      "Optional verification partners can be wired into measurement for independent viewability and brand-safety confirmation.",
  },
];

const RESULTS = [
  { value: 32, suffix: "%", label: "Illustrative CPA reduction*" },
  { value: 71, suffix: "%", label: "Illustrative viewability rate*" },
  { value: 48, suffix: "%", label: "Illustrative IVT reduction*" },
];

export default function ProgrammaticPage() {
  return (
    <>
      <PageHeader
        eyebrow="Platform"
        title="Enterprise Programmatic Stack"
        description="A unified DSP and SSP foundation for brand-safe buying, quality supply monetization, and accountable performance across Insurance and Home Services demand."
        dark
        primaryCta={{ href: "/advertisers", label: "Buy Media" }}
        secondaryCta={{ href: "/supply-partners", label: "Monetize Supply" }}
      />

      <Section>
        <SectionHeading
          eyebrow="Platform Architecture"
          title="Demand and supply built to work as one system"
          description="Two deep panels — DSP for accountable buying, SSP for quality monetization — with layered elevation that mirrors how the stack actually sits in a live flight."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-3xl bg-lx-indigo/15"
                aria-hidden="true"
              />
              <div className="relative rounded-3xl border border-lx-navy-700/10 bg-white p-7 shadow-[0_24px_60px_-28px_rgba(10,15,31,0.45)] sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lx-indigo">
                  DSP
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-lx-navy-900">
                  Demand-Side Platform
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-500">
                  Buy display, native, in-app, and CTV with outcome goals, private deals, and
                  feedback from calls and leads — not just clicks.
                </p>
                <ul className="mt-6 space-y-3">
                  {DSP_FEATURES.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-lx-navy-800">
                      <CheckDot />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative lg:mt-8">
              <div
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-3xl bg-lx-cyan/15"
                aria-hidden="true"
              />
              <div className="relative rounded-3xl border border-lx-navy-700/10 bg-white p-7 shadow-[0_24px_60px_-28px_rgba(10,15,31,0.45)] sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lx-cyan-500">
                  SSP
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-lx-navy-900">
                  Supply-Side Platform
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-500">
                  Package and price inventory with transparency so premium publishers and app
                  partners earn yield without sacrificing buyer trust.
                </p>
                <ul className="mt-6 space-y-3">
                  {SSP_FEATURES.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-lx-navy-800">
                      <CheckDot accent="cyan" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section dark>
        <SectionHeading
          eyebrow="Brand Safety & Quality"
          title="Controls that protect every impression dollar"
          description="Six focused layers — from pre-bid filters to third-party verification — designed to keep campaigns measurable and defensible."
          light
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SAFETY.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <TiltCard className="h-full border-white/10 bg-lx-navy-800/70">
                <item.icon className="mb-4 h-6 w-6 text-lx-cyan" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-300">{item.description}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Technical Capabilities"
          title="Bidding intelligence and operator-grade analytics"
          description="Expand each module for the full capability checklist — built for teams that optimize weekly, not just launch and hope."
        />
        <ProgrammaticAccordions />
      </Section>

      <Section dark className="bg-lx-ink">
        <SectionHeading
          eyebrow="Proven Results"
          title="Illustrative outcomes from stack-led optimization"
          description="Example figures for design and planning conversations — replace with verified LeadAxis campaign results before public launch."
          light
        />
        <div className="grid gap-5 sm:grid-cols-3">
          {RESULTS.map((stat, i) => (
            <Reveal key={stat.label} delay={0.06 * i}>
              <TiltCard className="lx-glass border-white/10 bg-white/5 p-6">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} label={stat.label} />
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-lx-slate-500">
          *Illustrative example outcomes for presentation only — not audited performance claims.
        </p>
      </Section>

      <Section>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Put the stack to work
            </h2>
            <p className="mt-4 text-base leading-relaxed text-lx-slate-500 sm:text-lg">
              Advertisers scale accountable demand. Supply partners monetize quality inventory.
              LeadAxis Media connects both sides with the same safety and measurement DNA.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/advertisers" size="lg">
                For Advertisers
              </Button>
              <Button href="/supply-partners" size="lg" variant="outline">
                For Supply Partners
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}

function CheckDot({ accent = "indigo" }: { accent?: "indigo" | "cyan" }) {
  return (
    <span
      className={
        accent === "cyan"
          ? "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lx-cyan-500"
          : "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lx-indigo"
      }
      aria-hidden="true"
    />
  );
}
