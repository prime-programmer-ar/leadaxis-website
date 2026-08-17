import type { Metadata } from "next";
import {
  Award,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  Trophy,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about LeadAxis Media — USA-based performance marketing and programmatic intelligence for Insurance and Home Services.",
  openGraph: {
    title: `About Us | ${SITE.name}`,
    description:
      "Mission, values, leadership placeholders, and USA-based operations for LeadAxis Media.",
    url: `${SITE.url}/about`,
  },
};

const VALUES = [
  {
    title: "Performance First",
    description:
      "We optimize for qualified outcomes — connected calls, validated leads, and measurable acquisitions — not vanity volume.",
    icon: Target,
  },
  {
    title: "Compliance Always",
    description:
      "Consent, disclosure, and quality controls are built into intake and routing so scale never outruns accountability.",
    icon: ShieldCheck,
  },
  {
    title: "Partnership Mindset",
    description:
      "Advertisers and supply partners get clear scorecards, shared goals, and operators who stay close to the work.",
    icon: Handshake,
  },
  {
    title: "Innovation Driven",
    description:
      "We keep iterating on routing logic, validation signals, and programmatic quality so programs compound over time.",
    icon: Lightbulb,
  },
];

const LEADERSHIP = [
  {
    initials: "AN",
    name: "Add Name",
    role: "Chief Executive Officer",
    bio: "Placeholder bio — replace with verified leadership background, focus areas, and tenure at LeadAxis Media.",
  },
  {
    initials: "AN",
    name: "Add Name",
    role: "VP, Growth & Partnerships",
    bio: "Placeholder bio — replace with verified experience across advertiser and supply-side relationship leadership.",
  },
  {
    initials: "AN",
    name: "Add Name",
    role: "Head of Compliance & Quality",
    bio: "Placeholder bio — replace with verified compliance, QA, and regulated-vertical operations expertise.",
  },
  {
    initials: "AN",
    name: "Add Name",
    role: "Head of Programmatic Supply",
    bio: "Placeholder bio — replace with verified DSP/SSP, brand safety, and marketplace packaging experience.",
  },
];

const AWARDS = [
  {
    title: "Fast-Growing Company",
    note: "Generic recognition badge — substitute with a verified award name and year before launch.",
    icon: TrendingUp,
  },
  {
    title: "Multi-Year Growth",
    note: "Generic recognition badge — substitute with a verified multi-year growth milestone or ranking.",
    icon: Trophy,
  },
  {
    title: "Enterprise Clients",
    note: "Generic recognition badge — substitute with a verified client-segment or category recognition.",
    icon: Award,
  },
];

function UsaMap() {
  return (
    <svg
      viewBox="0 0 640 400"
      className="h-auto w-full max-w-md"
      role="img"
      aria-label="Stylized map of the United States with LeadAxis Media headquarters marker"
    >
      <defs>
        <linearGradient id="usa-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#101830" />
          <stop offset="100%" stopColor="#1b2544" />
        </linearGradient>
        <radialGradient id="hq-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#35D6E0" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#4C5FF2" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#4C5FF2" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Simplified continental US silhouette */}
      <path
        d="M118 148 L152 120 L210 108 L268 98 L320 92 L372 96 L420 108 L458 128 L486 148 L512 170 L528 198 L536 230 L520 248 L492 258 L460 252 L438 268 L410 286 L378 298 L340 304 L302 298 L268 286 L238 268 L210 252 L178 248 L148 230 L128 198 L118 170 Z"
        fill="url(#usa-fill)"
        stroke="rgba(53,214,224,0.35)"
        strokeWidth="2"
      />
      {/* Alaska / Hawaii style accents (decorative) */}
      <path
        d="M72 286 L96 274 L118 286 L104 304 Z"
        fill="#1b2544"
        stroke="rgba(53,214,224,0.25)"
        strokeWidth="1.5"
      />
      <circle cx="168" cy="330" r="10" fill="#1b2544" stroke="rgba(53,214,224,0.25)" strokeWidth="1.5" />
      <circle cx="192" cy="338" r="7" fill="#1b2544" stroke="rgba(53,214,224,0.25)" strokeWidth="1.5" />
      {/* HQ glow + dot — Richmond, VA (approx. mid-Atlantic) */}
      <circle cx="500" cy="210" r="28" fill="url(#hq-glow)" />
      <circle cx="500" cy="210" r="7" fill="#35D6E0" />
      <circle cx="500" cy="210" r="11" fill="none" stroke="#35D6E0" strokeOpacity="0.55" strokeWidth="2" />
      <text
        x="500"
        y="188"
        textAnchor="middle"
        fill="#a6aec4"
        fontSize="11"
        fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
      >
        Richmond, VA
      </text>
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Growth · Recognition · Partnership"
        title="Built in the U.S. for accountable performance"
        description="LeadAxis Media connects advertisers and supply partners with pay-per-call, CPL, CPA, and programmatic programs designed for Insurance and Home Services."
        primaryCta={{ href: "/contact", label: "Talk With Our Team" }}
        secondaryCta={{ href: "/case-studies", label: "See Case Studies" }}
      />

      <Section>
        <SectionHeading
          eyebrow="Our Story"
          title="Performance marketing with an operator’s discipline"
          align="left"
        />
        <div className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-lx-slate-500 sm:text-lg">
          <Reveal>
            <p>
              LeadAxis Media started with a simple observation: growth teams were drowning in volume
              metrics that looked strong on dashboards and weak in the sales floor. Calls that never
              connected. Leads that could not be contacted. Programmatic spend that looked efficient
              until invalid traffic and weak viewability were accounted for.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <p>
              We built LeadAxis to treat qualification, consent, and routing as first-class product —
              not afterthoughts bolted onto a media buy. Today we operate USA-based programs across
              pay-per-call, cost-per-lead, cost-per-acquisition, and RTB inventory, with a focus on
              Insurance and Home Services where timing, territory, and compliance determine real ROI.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p>
              Our north star is predictable growth for partners who measure every dollar. That means
              clear attribution, honest scorecards, and operators who stay close to campaign reality
              instead of hiding behind blended averages.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section dark>
        <SectionHeading
          eyebrow="Our Values"
          title="Principles that shape every campaign"
          description="Four commitments that guide how we buy, sell, route, and report."
          light
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={0.05 * i}>
              <TiltCard className="h-full border-white/10 bg-lx-navy-800/70">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-lx-indigo to-lx-cyan text-white">
                  <value.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-300">{value.description}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Leadership Team"
          title="Operators behind the platform"
          description="Names below are clearly marked placeholders — replace with verified LeadAxis leaders before launch."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP.map((person, i) => (
            <Reveal key={`${person.role}-${i}`} delay={0.05 * i}>
              <article className="rounded-2xl border border-lx-navy-700/10 bg-white p-6 shadow-sm">
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-lx-indigo to-lx-cyan font-display text-sm font-semibold text-white"
                  aria-hidden="true"
                >
                  {person.initials}
                </div>
                <p className="font-display text-lg font-semibold text-lx-navy-900">
                  <span className="rounded bg-lx-amber/15 px-1.5 py-0.5 text-lx-indigo-700">
                    {person.name}
                  </span>
                </p>
                <p className="mt-1 text-sm font-medium text-lx-indigo">{person.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-lx-slate-500">{person.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section dark className="overflow-hidden">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="USA-Based Operations"
              title="Headquarters and contact"
              description="LeadAxis Media operates from Richmond, Virginia, supporting advertisers and supply partners across the United States."
              align="left"
              light
            />
            <address className="not-italic text-sm leading-relaxed text-lx-slate-300">
              <p className="font-medium text-white">{SITE.name}</p>
              <p className="mt-2">{SITE.hq.line1}</p>
              <p>{SITE.hq.line2}</p>
              <p>{SITE.hq.country}</p>
              <p className="mt-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-lx-cyan underline-offset-4 hover:underline"
                >
                  {SITE.email}
                </a>
              </p>
              <p className="mt-2">
                <a
                  href={SITE.phoneHref}
                  className="text-lx-cyan underline-offset-4 hover:underline"
                >
                  {SITE.phone}
                </a>
              </p>
            </address>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex justify-center rounded-3xl border border-white/10 bg-lx-navy-800/50 p-6">
              <UsaMap />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Recognition & Awards"
          title="Badges ready for verified substitutions"
          description="These are generic, substitutable recognition cards — not claims of specific third-party rankings."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {AWARDS.map((award, i) => (
            <Reveal key={award.title} delay={0.05 * i}>
              <TiltCard className="h-full border-lx-navy-700/10 bg-white text-lx-navy-900 shadow-sm" glow={false}>
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-lx-indigo/15 bg-lx-fog text-lx-indigo">
                  <award.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">{award.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-500">{award.note}</p>
                <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-wider text-lx-amber">
                  Substitutable placeholder
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section dark className="bg-lx-ink">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Ready to build the next growth engine?
          </h2>
          <p className="mt-4 text-lx-slate-300">
            Whether you buy outcomes or monetize premium inventory, LeadAxis Media is built for
            partners who measure what matters.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/advertisers" size="lg">
              For Advertisers
            </Button>
            <Button href="/supply-partners" size="lg" variant="secondary">
              For Supply Partners
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
