"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { FOOTER_RESOURCES, NAV_COMPANY, NAV_SOLUTIONS, SITE } from "@/lib/constants";
import { FooterNetwork } from "@/components/three/FooterNetwork";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.5h4.56V24H.22V8.5zM8.34 8.5h4.37v2.12h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.47 3.04 5.47 7V24h-4.56v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24H8.34V8.5z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-lx-ink text-white">
      <FooterNetwork />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo theme="dark" markSize={34} />
          <p className="mt-4 text-sm leading-relaxed text-lx-slate-300">{SITE.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-lx-slate-300">
            {SITE.hq.line1}
            <br />
            {SITE.hq.line2}
            <br />
            {SITE.hq.country}
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-lx-slate-300 transition hover:border-lx-cyan/40 hover:text-lx-cyan"
                aria-label="LeadAxis Media on LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 text-sm text-lx-slate-300 transition hover:text-lx-cyan"
              >
                <Mail className="h-4 w-4" />
                {SITE.email}
              </a>
            </div>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 text-sm text-lx-slate-300 transition hover:text-lx-cyan"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-lx-cyan">Company</h3>
          <ul className="mt-4 space-y-2">
            {NAV_COMPANY.filter((i) => i.href !== "/compliance").map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-lx-slate-300 hover:text-white">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-lx-cyan">Solutions</h3>
          <ul className="mt-4 space-y-2">
            {NAV_SOLUTIONS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-lx-slate-300 hover:text-white">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-lx-cyan">Resources</h3>
          <ul className="mt-4 space-y-2">
            {FOOTER_RESOURCES.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-lx-slate-300 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="text-xs text-lx-slate-500">
            © {new Date().getFullYear()} LeadAxis Media. USA-based performance marketing agency.
          </p>
          <div className="flex flex-wrap gap-2">
            {/* Placeholder badges — not real certifications */}
            {["TCPA-Aware Workflows", "Privacy-First Ops", "Quality Assurance"].map((label) => (
              <span
                key={label}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.65rem] text-lx-slate-300"
                title="Illustrative placeholder badge — replace with real certifications"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
