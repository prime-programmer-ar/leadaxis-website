import type { Metadata } from "next";
import {
  ClipboardCheck,
  FileKey2,
  Lock,
  PhoneCall,
  ScrollText,
  Shield,
  ShieldCheck,
  UserX,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Technology & Compliance",
  description:
    "LeadAxis Media TCPA-aware consent workflows, regulated vertical guidance, data security practices, and quality assurance controls.",
};

const CONSENT_ITEMS = [
  "Clear identification of LeadAxis Media and the advertiser purpose",
  "Explicit affirmative action before dial or SMS outreach",
  "Timestamp, IP or session ID, and source URL retained with the record",
  "Language suited to the channel (web form, click-to-call, SMS keyword)",
  "Versioned templates so creative and legal stay in sync",
];

const REVOCATION_ITEMS = [
  "Honor stop, unsubscribe, and do-not-call requests promptly",
  "Sync suppression lists across call, SMS, and lead delivery paths",
  "Maintain DNC and internal do-not-contact overlays on campaigns",
  "Document revocation events for audit readiness",
  "Provide partner workflows to push updates into shared suppressions",
];

const REGULATED = [
  {
    title: "CMS / Medicare Guidelines",
    description:
      "Enrollment messaging, restricted hours, and disclosure practices aligned to how Medicare Advantage and related outreach must be handled in market.",
    points: [
      "Consent and purpose disclosed before transfer",
      "Seasonal pacing for AEP and OEP windows",
      "No implication of government endorsement",
    ],
  },
  {
    title: "ACA Compliance",
    description:
      "Marketplace and health coverage campaigns structured around accurate product framing and state-aware qualification rules.",
    points: [
      "Open enrollment and SEP-aware creative notes",
      "Household and coverage-intent screening options",
      "Consent language matched to lead or call path",
    ],
  },
  {
    title: "State Regulations",
    description:
      "State-level insurance and telemarketing nuances inform geo controls, scripting notes, and partner onboarding checklists.",
    points: [
      "Geo and offer restrictions by state",
      "Partner attestation during onboarding",
      "Ongoing monitoring for policy changes",
    ],
  },
];

const SECURITY = [
  {
    icon: Lock,
    title: "Encryption",
    description:
      "TLS in transit and encrypted storage for sensitive lead and consent records handled within LeadAxis systems.",
  },
  {
    icon: FileKey2,
    title: "Data Handling",
    description:
      "Need-to-know access, retention windows matched to campaign contracts, and minimized fields wherever possible.",
  },
  {
    icon: ScrollText,
    title: "Audit Logs",
    description:
      "Access and delivery events logged so operations and partners can reconstruct what happened when questions arise.",
  },
  {
    icon: Shield,
    title: "Privacy Compliance",
    description:
      "CCPA/CPRA and GDPR-oriented processes for requests, disclosures, and processor obligations where they apply.",
  },
];

const CALL_QA = [
  "Recording availability where contractually required",
  "Talk-time and silence threshold reviews",
  "Script adherence spot checks",
  "Misrepresentation and pressure-tactic flags",
  "Transfer quality and warm-handoff scoring",
  "Feedback loops to creative and sourcing teams",
];

const LEAD_QA = [
  "Required field completeness checks",
  "Phone and email format validation",
  "Duplicate and velocity suppression",
  "Consent artifact attached to the record",
  "Source and timestamp integrity",
  "Post-delivery dispute and scrub workflows",
];

export default function CompliancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Trust"
        title="Technology & Compliance"
        description="Operational controls for consent, regulated verticals, data protection, and quality — engineered so growth never outruns accountability."
        dark
        primaryCta={{ href: "/contact", label: "Contact Compliance" }}
        secondaryCta={{ href: "/privacy", label: "Privacy Policy" }}
      />

      <Section>
        <SectionHeading
          eyebrow="TCPA Compliance"
          title="Consent that holds up when it matters"
          description="Two working panels cover how LeadAxis Media captures permission and how we honor revocation and do-not-contact obligations across channels."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-lx-navy-700/10 bg-white p-7 shadow-sm sm:p-8">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-lx-indigo to-lx-cyan text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold text-lx-navy-900">
                Consent Management
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-lx-slate-500">
                Capture affirmative consent with enough context to prove who agreed, to what, and
                when — before outreach begins.
              </p>
              <ul className="mt-5 space-y-2.5">
                {CONSENT_ITEMS.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-lx-navy-800">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lx-indigo"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <aside className="mt-6 rounded-2xl border border-lx-cyan-500/30 bg-lx-cyan/10 px-4 py-4 text-sm leading-relaxed text-lx-navy-900">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lx-cyan-500">
                  Sample consent language
                </p>
                <p className="mt-2 italic">
                  &ldquo;By submitting this form, I agree that LeadAxis Media and its advertised
                  insurance or home-service partners may contact me by phone call, text, or email
                  at the number and address provided about related offers, using an autodialer or
                  prerecorded voice if applicable. Consent is not required to purchase. Message and
                  data rates may apply. I can revoke consent at any time.&rdquo;
                </p>
                <p className="mt-3 text-xs text-lx-slate-500">
                  Plain-language sample for illustration — counsel should adapt final wording to
                  each campaign, state, and channel.
                </p>
              </aside>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-lx-navy-700/10 bg-white p-7 shadow-sm sm:p-8">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-lx-indigo to-lx-cyan text-white">
                <UserX className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-semibold text-lx-navy-900">
                Revocation &amp; DNC
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-lx-slate-500">
                Permission is not permanent. Revocation and do-not-contact signals must travel with
                the consumer across every delivery path we operate.
              </p>
              <ul className="mt-5 space-y-2.5">
                {REVOCATION_ITEMS.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-lx-navy-800">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lx-cyan-500"
                      aria-hidden="true"
                    />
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
          eyebrow="Regulated Vertical Compliance"
          title="Insurance outreach with clear guardrails"
          description="Medicare, ACA, and state-level considerations shape how LeadAxis Media structures campaigns — with no claim of government affiliation."
          light
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {REGULATED.map((col, i) => (
            <Reveal key={col.title} delay={0.05 * i}>
              <div className="h-full rounded-2xl border border-white/10 bg-lx-navy-800/70 p-6">
                <h3 className="font-display text-lg font-semibold text-white">{col.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-300">{col.description}</p>
                <ul className="mt-4 space-y-2">
                  {col.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-lx-slate-300">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lx-cyan"
                        aria-hidden="true"
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.12}>
          <div className="mt-8 rounded-2xl border border-lx-amber/40 bg-lx-amber/10 px-5 py-4 text-sm leading-relaxed text-lx-slate-300">
            <strong className="font-semibold text-lx-amber">Important disclaimer: </strong>
            LeadAxis Media is not affiliated with, endorsed by, or acting on behalf of Medicare,
            the Centers for Medicare &amp; Medicaid Services (CMS), or any government agency.
            Medicare-related marketing is conducted solely on behalf of participating private
            advertisers and must follow applicable rules and disclosures.
          </div>
        </Reveal>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Data Security & Privacy"
          title="Protecting consumer and partner data"
          description="Four pillars cover how we encrypt, handle, log, and respond to privacy obligations across campaigns."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY.map((card, i) => (
            <Reveal key={card.title} delay={0.05 * i}>
              <TiltCard className="h-full border-lx-navy-700/10 bg-white text-lx-navy-900 shadow-sm">
                <card.icon className="mb-4 h-6 w-6 text-lx-indigo" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lx-slate-500">{card.description}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Quality Assurance"
          title="Monitoring that keeps delivery honest"
          description="Call and lead QA checklists keep partners aligned on what &ldquo;qualified&rdquo; means in practice."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-3xl border border-lx-navy-700/10 bg-lx-fog p-7 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <PhoneCall className="h-5 w-5 text-lx-indigo" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-lx-navy-900">
                  Call Quality Monitoring
                </h3>
              </div>
              <ul className="space-y-2.5">
                {CALL_QA.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-lx-navy-800">
                    <ClipboardCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-lx-cyan-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-lx-navy-700/10 bg-lx-fog p-7 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <ClipboardCheck className="h-5 w-5 text-lx-indigo" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-lx-navy-900">
                  Lead Validation
                </h3>
              </div>
              <ul className="space-y-2.5">
                {LEAD_QA.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-lx-navy-800">
                    <ClipboardCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-lx-cyan-500"
                      aria-hidden="true"
                    />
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
          eyebrow="Certifications & Partnerships"
          title="Badge slots reserved for verified credentials"
          description="Placeholder placements only — do not treat these as active certifications until official assets and legal approval are added."
          light
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* PLACEHOLDER: Replace with verified certification / partnership badge artwork once approved. */}
          {["Security Review", "Privacy Framework", "Industry Partner", "Measurement Partner"].map(
            (label, i) => (
              <Reveal key={label} delay={0.04 * i}>
                <div className="flex h-36 flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-white/5 px-4 text-center">
                  {/* PLACEHOLDER BADGE SLOT — not a real certification claim */}
                  <div className="mb-3 h-12 w-12 rounded-full border border-white/15 bg-white/5" />
                  <p className="text-sm font-medium text-lx-slate-300">{label}</p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-lx-slate-500">
                    Placeholder
                  </p>
                </div>
              </Reveal>
            ),
          )}
        </div>
      </Section>

      <Section>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Questions about our controls?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-lx-slate-500 sm:text-lg">
              Reach the compliance team for partner questionnaires, consent reviews, or data
              handling discussions — or review how we describe privacy practices in full.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact" size="lg">
                Contact Compliance Team
              </Button>
              <Button href="/privacy" size="lg" variant="outline">
                View Privacy Policy
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
