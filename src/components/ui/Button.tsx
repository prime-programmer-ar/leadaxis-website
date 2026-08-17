"use client";

import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "lx-gradient-bg lx-glow lx-glow-hover text-white border-transparent hover:brightness-110 active:scale-[0.98]",
  secondary:
    "bg-white/8 text-white border border-white/20 hover:bg-white/12 hover:border-lx-cyan/50 active:scale-[0.98]",
  ghost: "bg-transparent text-lx-navy-900 hover:bg-lx-fog border border-transparent",
  outline:
    "bg-transparent text-lx-navy-900 border border-lx-navy-700/20 hover:border-lx-cyan-500 hover:text-lx-indigo-700 active:scale-[0.98]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button({ variant = "primary", size = "md", className, children, ...props }, ref) {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lx-cyan focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
      variants[variant],
      sizes[size],
      className,
    );

    if ("href" in props && props.href) {
      const { href, ...rest } = props;
      return (
        <Link href={href} className={classes} ref={ref as React.Ref<HTMLAnchorElement>} {...rest}>
          {children}
        </Link>
      );
    }

    const buttonProps = props as ButtonAsButton;
    return (
      <button className={classes} ref={ref as React.Ref<HTMLButtonElement>} {...buttonProps}>
        {children}
      </button>
    );
  },
);
