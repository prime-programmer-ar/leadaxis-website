import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AxisPulseMark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-lx-ink px-4 py-24 text-center text-white sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, color-mix(in srgb, #4C5FF2 40%, transparent), transparent 55%), radial-gradient(ellipse at 80% 80%, color-mix(in srgb, #35D6E0 18%, transparent), transparent 45%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-xl">
        <div className="mx-auto mb-6 inline-flex rounded-2xl border border-white/10 bg-white/5 p-3">
          <AxisPulseMark size={48} className="text-slate-200" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-lx-cyan">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          This page is off the grid
        </h1>
        <p className="mt-4 text-base leading-relaxed text-lx-slate-300">
          The route you requested isn&apos;t part of the LeadAxis Media site map. Head home or reach
          the team and we&apos;ll point you in the right direction.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" size="lg">
            Back to Home
          </Button>
          <Button href="/contact" size="lg" variant="secondary">
            Contact Us
          </Button>
        </div>
        <p className="mt-8 text-sm text-lx-slate-500">
          Looking for results?{" "}
          <Link href="/case-studies" className="text-lx-cyan underline-offset-4 hover:underline">
            Browse case studies
          </Link>
        </p>
      </div>
    </section>
  );
}
