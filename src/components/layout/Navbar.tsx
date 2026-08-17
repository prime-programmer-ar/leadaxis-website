"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Building2,
  ChevronDown,
  Cpu,
  Layers,
  Mail,
  Menu,
  Network,
  ShieldCheck,
  Target,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { NAV_COMPANY, NAV_SOLUTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/components/motion/useMotionPrefs";

const ICONS = {
  Target,
  Network,
  Layers,
  Cpu,
  Building2,
  BarChart3,
  ShieldCheck,
  Mail,
} as const;

type MenuKey = "solutions" | "company" | null;

function MegaPanel({
  items,
  open,
  onClose,
  id,
}: {
  items: typeof NAV_SOLUTIONS | typeof NAV_COMPANY;
  open: boolean;
  onClose: () => void;
  id: string;
}) {
  const reduced = usePrefersReducedMotion();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id={id}
          role="menu"
          initial={reduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-1/2 top-full z-50 mt-3 w-[min(640px,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-white/10 bg-lx-navy-900/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl"
        >
          <div className="grid gap-2 sm:grid-cols-2">
            {items.map((item) => {
              const Icon = ICONS[item.icon as keyof typeof ICONS];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={onClose}
                  className="group flex gap-3 rounded-xl border border-transparent p-3 transition-all hover:-translate-y-0.5 hover:border-lx-cyan/30 hover:bg-white/5 focus-visible:border-lx-cyan/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-lx-indigo/30 to-lx-cyan/20 text-lx-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white group-hover:text-lx-cyan">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-lx-slate-300">
                      {item.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MenuKey>(null);
  const navRef = useRef<HTMLElement>(null);
  const solutionsId = useId();
  const companyId = useId();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggle = (key: MenuKey) => setOpenMenu((prev) => (prev === key ? null : key));

  return (
    <header
      ref={navRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "lx-nav-shimmer lx-glass border-b border-white/5" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="relative z-10" aria-label="LeadAxis Media home">
          <Logo theme="dark" markSize={32} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <div className="relative">
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-lx-slate-300 transition-colors hover:text-white",
                openMenu === "solutions" && "text-lx-cyan",
              )}
              aria-expanded={openMenu === "solutions"}
              aria-haspopup="menu"
              aria-controls={solutionsId}
              onClick={() => toggle("solutions")}
            >
              Solutions
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", openMenu === "solutions" && "rotate-180")}
              />
            </button>
            <MegaPanel
              id={solutionsId}
              items={NAV_SOLUTIONS}
              open={openMenu === "solutions"}
              onClose={() => setOpenMenu(null)}
            />
          </div>
          <div className="relative">
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-lx-slate-300 transition-colors hover:text-white",
                openMenu === "company" && "text-lx-cyan",
              )}
              aria-expanded={openMenu === "company"}
              aria-haspopup="menu"
              aria-controls={companyId}
              onClick={() => toggle("company")}
            >
              Company
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", openMenu === "company" && "rotate-180")}
              />
            </button>
            <MegaPanel
              id={companyId}
              items={NAV_COMPANY}
              open={openMenu === "company"}
              onClose={() => setOpenMenu(null)}
            />
          </div>
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact" size="sm">
            Get Started
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={reduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduced ? undefined : { x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed inset-0 top-16 z-40 flex flex-col bg-lx-ink px-4 pb-6 pt-4 lg:hidden"
          >
            <div className="flex-1 space-y-2 overflow-y-auto">
              {(
                [
                  { key: "solutions" as const, label: "Solutions", items: NAV_SOLUTIONS },
                  { key: "company" as const, label: "Company", items: NAV_COMPANY },
                ] as const
              ).map((group) => (
                <div key={group.key} className="rounded-2xl border border-white/10 bg-lx-navy-900/60">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-4 py-4 text-left text-base font-semibold text-white"
                    onClick={() =>
                      setMobileAccordion((prev) => (prev === group.key ? null : group.key))
                    }
                    aria-expanded={mobileAccordion === group.key}
                  >
                    {group.label}
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 transition-transform",
                        mobileAccordion === group.key && "rotate-180",
                      )}
                    />
                  </button>
                  {mobileAccordion === group.key ? (
                    <div className="space-y-1 border-t border-white/10 px-2 pb-3">
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-xl px-3 py-3 text-sm text-lx-slate-300 hover:bg-white/5 hover:text-white"
                        >
                          <span className="font-medium text-white">{item.title}</span>
                          <span className="mt-0.5 block text-xs text-lx-slate-500">
                            {item.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
            <Button href="/contact" size="lg" className="mt-4 w-full" onClick={() => setMobileOpen(false)}>
              Get Started
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
