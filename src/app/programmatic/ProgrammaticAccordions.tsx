"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/motion/useMotionPrefs";
import { cn } from "@/lib/utils";

type AccordionBlock = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

const BLOCKS: AccordionBlock[] = [
  {
    id: "bidder",
    title: "Intelligent Bidder",
    description:
      "Decisioning that balances bid price, predicted outcome quality, and pacing so spend follows signal — not noise.",
    items: [
      "Real-time bid shading and floor-aware bidding",
      "Outcome-weighted scoring for CPA and CPL goals",
      "Frequency and recency caps across devices",
      "Geo, daypart, and inventory-type pacing",
      "Creative and landing-page multivariate hooks",
      "Budget flighting with under-delivery alerts",
      "Private marketplace priority lanes",
      "Feedback loops from post-click and post-call events",
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Reporting",
    description:
      "Reporting designed for operators who need clarity on what moved cost, quality, and downstream conversion.",
    items: [
      "Unified dashboards across DSP and SSP activity",
      "Viewability, IVT, and brand-safety breakdowns",
      "Path-to-conversion and multi-touch summaries",
      "Custom dimensions for vertical and offer type",
      "Scheduled exports and webhook delivery",
      "Anomaly detection on spend and fill rate",
      "Partner-level scorecards for PMP deals",
      "Illustrative forecasting for flight planning",
    ],
  },
];

function Accordion({
  block,
  open,
  onToggle,
}: {
  block: AccordionBlock;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();
  const buttonId = useId();
  const reduced = usePrefersReducedMotion();

  return (
    <div className="overflow-hidden rounded-2xl border border-lx-navy-700/10 bg-white shadow-sm">
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left hover:bg-lx-fog/70"
      >
        <span>
          <span className="block font-display text-xl font-semibold text-lx-navy-900">
            {block.title}
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-lx-slate-500">
            {block.description}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "mt-1 h-5 w-5 shrink-0 text-lx-indigo transition-transform duration-300",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="grid gap-3 border-t border-lx-navy-700/10 px-6 py-5 sm:grid-cols-2">
              {block.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-lx-navy-800">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-lx-cyan-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function ProgrammaticAccordions() {
  const [openId, setOpenId] = useState<string | null>(BLOCKS[0].id);

  return (
    <div className="space-y-4">
      {BLOCKS.map((block) => (
        <Accordion
          key={block.id}
          block={block}
          open={openId === block.id}
          onToggle={() => setOpenId((prev) => (prev === block.id ? null : block.id))}
        />
      ))}
    </div>
  );
}
