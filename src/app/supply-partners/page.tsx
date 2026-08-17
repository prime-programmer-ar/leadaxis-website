import type { Metadata } from "next";
import {
  AlertTriangle,
  Check,
  Globe2,
  Info,
  LayoutTemplate,
  LineChart,
  MonitorSmartphone,
  Plug,
  Shield,
  Smartphone,
  Tv,
  Zap,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal } from "@/components/motion/Reveal";
import { SupplyForm } from "@/components/forms/SupplyForm";

export const metadata: Metadata = {
  title: "RTB Supply Partner Program",
  description:
    "Monetize display, native, in-app, and CTV inventory with LeadAxis Media's RTB supply partner program—premium demand, brand safety, and transparent reporting.",
};

const SUPPLY_TYPES = [
  {
    icon: MonitorSmartphone,
    title: "Display / Open Web",
    description:
      "Standard and rich media placements across premium open-web inventory with viewability and brand-safety controls.",
  },
  {
    icon: LayoutTemplate,
    title: "In-Content / Native",
    description:
      "Context-aligned native units that match publisher aesthetics while preserving measurable delivery standards.",
  },
  {
    icon: Smartphone,
    title: "Mobile In-App",
    description:
      "SDK and in-app placements across iOS and Android environments with clear app-ID transparency.",
  },
  {
    icon: Tv,
    title: "CTV / Video",
    description:
      "Connected TV and digital video inventory for brand-safe, high-attention environments at scale.",
  },
];

const WHY_PARTNER = [
  {
    icon: LineChart,
    title: "Premium CPMs",
    description:
      "Access demand that values clean inventory, viewability, and contextual relevance—not just lowest-cost fill.",
  },
  {
    icon: Zap,
    title: "Real-Time Bidding",
    description:
      "Compete in open auction and private marketplace deals with low-latency OpenRTB and Prebid paths.",
  },
  {
    icon: Shield,
    title: "Brand Safety",
    description:
      "Pre-bid filters, inventory scoring, and category exclusions that protect both buyers and publishers.",
  },
  {
    icon: LineChart,
    title: "Transparent Reporting",
    description:
      "Clear delivery, win-rate, and quality metrics so you can optimize yield without guessing.",
  },
  {
    icon: Plug,
    title: "Easy Integration",
    description:
      "Prebid.js, OpenRTB 2.x/2.6, and tag-based paths with dedicated technical onboarding support.",
  },
  {
    icon: Globe2,
    title: "Global Demand",
    description:
      "Diversified buyer demand across performance and brand campaigns seeking quality, brand-safe supply.",
  },
];

const MIN_REQUIREMENTS = [
  "Declared inventory type and placement taxonomy",
  "Accurate domain / app-ID representation",
  "Minimum viewability thresholds by format",
  "Consent string / privacy signal support where required",
  "Ads.txt / app-ads.txt alignment for claimed inventory",
  "Responsive technical contact for incident response",
];

const FRAUD_POLICY = [
  "Zero tolerance for IVT, bots, and spoofed inventory",
  "Immediate suspension for misrepresented supply",
  "Ongoing traffic-quality sampling and scoring",
  "Required cooperation with third-party verification",
  "No incentivized or forced-click environments",
  "Right to withhold payment for invalidated traffic",
];

const INTEGRATIONS = [
  {
    title: "Prebid.js",
    description:
      "Client-side header bidding adapters for publishers who want competitive auctions without a full SSP rebuild.",
    chip: "pbjs.requestBids()",
  },
  {
    title: "OpenRTB 2.x / 2.6",
    description:
      "Server-to-server bidding with OpenRTB endpoints suitable for SSPs, exchanges, and mediation layers.",
    chip: "POST /openrtb2/auction",
  },
  {
    title: "Ad Tags",
    description:
      "Straightforward JS / iframe tags for rapid monetization of approved placements and direct deals.",
    chip: "<script src=\"lx-tag.js\">",
  },
];

export default function SupplyPartnersPage() {
  return (
    <>
      <div className="border-b border-lx-indigo/15 bg-lx-navy-900/95 px-4 py-3 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-start gap-3 sm:items-center">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lx-cyan/15 text-lx-cyan">
            <Info className="h-4 w-4" aria-hidden="true" />
          </span>
          <p className="text-sm leading-relaxed text-lx-slate-300">
            <span className="font-medium text-white">Scope note:</span> LeadAxis performance (call and
            lead) programs are advertiser-facing. This RTB Supply Partner Program is for{" "}
            <span className="text-lx-cyan">display, native, in-app, and CTV inventory only</span>.
          </p>
        </div>
      </div>

      <PageHeader
        dark
        eyebrow="Supply Partners"
        title="RTB Supply Partner Program"
        description="Monetize premium display, native, in-app, and CTV inventory with brand-safe demand, transparent reporting, and flexible integration paths."
        primaryCta={{ href: "#apply", label: "Apply as RTB Supply" }}
        secondaryCta={{ href: "/contact", label: "Contact Partnerships" }}
        className="pt-20"
      />

      <Section>
        <SectionHeading
          eyebrow="Eligible Supply"
          title="Eligible Supply Types"
          description="We partner with publishers and platforms that can deliver transparent, brand-safe inventory across these formats."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPLY_TYPES.map((item, i) => (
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

      <Section dark>
        <SectionHeading
          eyebrow="Partnership"
          title="Why Partner With Us"
          description="Quality demand, clean technical paths, and reporting that helps you grow yield without compromising inventory integrity."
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
          eyebrow="Traffic Quality"
          title="Traffic Quality Requirements"
          description="We protect buyers—and serious publishers—by enforcing clear quality floors and a firm fraud policy."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-lx-navy-700/10 bg-white p-7 shadow-sm sm:p-8">
              <h3 className="font-display text-xl font-semibold text-lx-navy-900">
                Minimum Requirements
              </h3>
              <ul className="mt-5 space-y-3">
                {MIN_REQUIREMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-lx-navy-900">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lx-cyan-500" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-lx-danger/25 bg-gradient-to-br from-lx-danger/5 to-white p-7 shadow-sm sm:p-8">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-lx-danger" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-lx-navy-900">Fraud Policy</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {FRAUD_POLICY.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-lx-navy-900">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lx-danger" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section dark>
        <SectionHeading
          eyebrow="Technical"
          title="Integration Methods"
          description="Connect through the path that fits your stack—header bidding, OpenRTB, or direct tags."
          light
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {INTEGRATIONS.map((item, i) => (
            <Reveal key={item.title} delay={0.06 * i}>
              <TiltCard className="h-full">
                <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-300">{item.description}</p>
                <code className="mt-5 inline-block max-w-full truncate rounded-lg border border-white/10 bg-lx-ink/60 px-3 py-2 font-mono text-xs text-lx-cyan">
                  {item.chip}
                </code>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="apply">
        <SectionHeading
          eyebrow="Apply"
          title="Apply as RTB Supply"
          description="Share your inventory profile and preferred integration path. Our partnerships team will respond with next steps."
        />
        <div className="mx-auto max-w-2xl rounded-2xl border border-lx-navy-700/10 bg-white p-6 shadow-sm sm:p-8">
          <SupplyForm />
        </div>
      </Section>
    </>
  );
}
