import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/constants";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V23h-4v-6.6c0-1.57-.03-3.59-2.19-3.59-2.19 0-2.53 1.71-2.53 3.48V23h-4V8.5z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact LeadAxis Media to discuss pay-per-call, CPL, CPA, or programmatic growth. We typically respond within one business day.",
  openGraph: {
    title: `Contact | ${SITE.name}`,
    description: "Let's build your next growth engine with LeadAxis Media.",
    url: `${SITE.url}/contact`,
  },
};

function ContactNetworkBg() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="contact-net" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4C5FF2" />
          <stop offset="100%" stopColor="#35D6E0" />
        </linearGradient>
      </defs>
      {[
        [80, 90],
        [220, 70],
        [360, 120],
        [520, 80],
        [680, 140],
        [140, 220],
        [300, 250],
        [460, 210],
        [620, 260],
        [100, 360],
        [260, 400],
        [420, 360],
        [580, 420],
        [720, 340],
        [180, 500],
        [380, 520],
        [560, 500],
        [700, 480],
      ].map(([x, y], i, arr) => {
        const next = arr[(i + 1) % arr.length];
        const skip = arr[(i + 3) % arr.length];
        return (
          <g key={`${x}-${y}`}>
            <line x1={x} y1={y} x2={next[0]} y2={next[1]} stroke="url(#contact-net)" strokeWidth="1" />
            <line
              x1={x}
              y1={y}
              x2={skip[0]}
              y2={skip[1]}
              stroke="url(#contact-net)"
              strokeWidth="0.75"
              opacity="0.55"
            />
            <circle cx={x} cy={y} r="2.5" fill="#35D6E0" />
          </g>
        );
      })}
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Build Your Growth Engine"
        description="Tell us about your advertiser goals or supply inventory. A LeadAxis operator will follow up with next steps."
        dark
      />

      <Section className="overflow-hidden bg-lx-fog">
        <ContactNetworkBg />
        <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="lx-glass-light h-full rounded-2xl border border-lx-navy-700/10 p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-xl font-semibold text-lx-navy-900">Talk with LeadAxis</h2>
              <p className="mt-2 text-sm leading-relaxed text-lx-slate-500">
                Prefer email or a calendar hold? Use the details below while we finalize scheduling
                integrations.
              </p>

              <ul className="mt-6 space-y-4 text-sm text-lx-navy-900">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lx-indigo" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Headquarters</p>
                    <p className="mt-1 text-lx-slate-500">{SITE.hq.line1}</p>
                    <p className="text-lx-slate-500">{SITE.hq.line2}</p>
                    <p className="text-lx-slate-500">{SITE.hq.country}</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-lx-indigo" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="mt-1 inline-block text-lx-indigo underline-offset-4 hover:underline"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-lx-indigo" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <a
                      href={SITE.phoneHref}
                      className="mt-1 inline-block text-lx-indigo underline-offset-4 hover:underline"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <LinkedInIcon className="mt-0.5 h-4 w-4 shrink-0 text-lx-indigo" />
                  <div>
                    <p className="font-medium">LinkedIn</p>
                    <a
                      href={SITE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-lx-indigo underline-offset-4 hover:underline"
                    >
                      LeadAxis Media
                    </a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-lx-indigo" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Response time</p>
                    <p className="mt-1 text-lx-slate-500">
                      Most inquiries receive a reply within one business day during U.S. weekday hours.
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 rounded-xl border border-dashed border-lx-navy-700/20 bg-lx-fog/80 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lx-indigo">
                  Calendly embed placeholder
                </p>
                <p className="mt-2 text-sm text-lx-slate-500">
                  Drop your scheduling embed here (Calendly, Chili Piper, or similar). Until then,
                  email us and we&apos;ll propose times manually.
                </p>
                <div className="mt-4 flex h-36 items-center justify-center rounded-lg border border-lx-navy-700/10 bg-white text-center text-xs text-lx-slate-500">
                  [Scheduling widget placeholder]
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
