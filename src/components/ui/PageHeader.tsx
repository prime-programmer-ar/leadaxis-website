import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  description,
  dark = false,
  primaryCta,
  secondaryCta,
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8",
        dark ? "bg-lx-ink text-white" : "bg-lx-fog text-lx-navy-900",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background: dark
            ? "radial-gradient(ellipse at 20% 0%, color-mix(in srgb, #4C5FF2 35%, transparent), transparent 55%)"
            : "radial-gradient(ellipse at 80% 0%, color-mix(in srgb, #35D6E0 18%, transparent), transparent 50%)",
        }}
      />
      <div className="relative mx-auto max-w-5xl text-center">
        {eyebrow ? (
          <span
            className={cn(
              "mb-4 inline-flex rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
              dark
                ? "border-lx-cyan/30 bg-white/5 text-lx-cyan"
                : "border-lx-indigo/20 bg-white text-lx-indigo-700",
            )}
          >
            {eyebrow}
          </span>
        ) : null}
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p
            className={cn(
              "mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg",
              dark ? "text-lx-slate-300" : "text-lx-slate-500",
            )}
          >
            {description}
          </p>
        ) : null}
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {primaryCta ? (
              <Button href={primaryCta.href} size="lg">
                {primaryCta.label}
              </Button>
            ) : null}
            {secondaryCta ? (
              <Button
                href={secondaryCta.href}
                size="lg"
                variant={dark ? "secondary" : "outline"}
              >
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
