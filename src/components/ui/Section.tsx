import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  id?: string;
  containerClassName?: string;
};

export function Section({ children, className, dark, id, containerClassName }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative px-4 py-20 sm:px-6 lg:px-8",
        dark ? "bg-lx-navy-900 text-white" : "bg-lx-fog text-lx-navy-900",
        className,
      )}
    >
      <div className={cn("mx-auto max-w-6xl", containerClassName)}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div className={cn("mb-12 max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.2em]",
            light ? "text-lx-cyan" : "text-lx-indigo",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {description ? (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-lx-slate-300" : "text-lx-slate-500")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
