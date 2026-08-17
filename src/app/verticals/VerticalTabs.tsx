"use client";

import {
  useCallback,
  useEffect,
  useId,
  useState,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { usePrefersReducedMotion } from "@/components/motion/useMotionPrefs";
import { cn } from "@/lib/utils";

type StripTone = "indigo" | "cyan" | "amber" | "success" | "navy";

type VerticalCard = {
  id: string;
  title: string;
  summary: string;
  features: string[];
  stripLabel: string;
  stripBody: string;
  stripTone: StripTone;
};

const TABS = [
  { id: "insurance", label: "Insurance", hash: "insurance" },
  { id: "home-services", label: "Home Services", hash: "home-services" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const INSURANCE: VerticalCard[] = [
  {
    id: "medicare",
    title: "Medicare",
    summary:
      "Enrollment-season and year-round Medicare Advantage and Supplement demand with consent-aware routing and agent-ready call handoffs.",
    features: [
      "AEP and OEP pacing with geo and plan-type filters",
      "Live call transfer with recorded consent capture",
      "Age-band and ZIP qualification before transfer",
      "Duplicate and cool-down suppression windows",
      "Agent script alignment and disposition feedback loops",
    ],
    stripLabel: "Compliance Note",
    stripBody:
      "Medicare campaigns require explicit consent language, restricted hours, and clear disclosure that LeadAxis Media is not affiliated with or endorsed by Medicare or CMS.",
    stripTone: "indigo",
  },
  {
    id: "aca",
    title: "ACA / Health Insurance",
    summary:
      "Marketplace and off-exchange health coverage campaigns tuned for open enrollment peaks and year-round Special Enrollment windows.",
    features: [
      "Household size and income-intent screening options",
      "State and county inventory controls",
      "Call and form hybrid delivery",
      "Carrier and broker routing rules",
      "Real-time lead validation and timestamped consent",
    ],
    stripLabel: "Key Metrics",
    stripBody:
      "Programs typically track contact rate, enrollment-intent score, talk time, and verified consent completeness — not just raw inquiry volume.",
    stripTone: "cyan",
  },
  {
    id: "auto",
    title: "Auto Insurance",
    summary:
      "High-intent shoppers comparing coverage, rates, and renewals — optimized for speed-to-contact and multi-quote workflows.",
    features: [
      "Vehicle and coverage-intent filters",
      "Shared and exclusive lead packaging",
      "Pay-per-call and CPL blending",
      "State DOI-aware messaging guardrails",
      "Hour-of-day pacing for contact centers",
    ],
    stripLabel: "Volume Capability",
    stripBody:
      "Auto demand scales through layered sources with quality floors — volume expands only when talk-time and contact thresholds stay within agreed ranges.",
    stripTone: "amber",
  },
  {
    id: "final-expense",
    title: "Final Expense",
    summary:
      "Sensitive, high-trust outreach for burial and final expense coverage with respectful scripting and careful audience controls.",
    features: [
      "Age and life-stage targeting bands",
      "Soft-pitch call paths with recorded opt-in",
      "Do-not-contact and revocation sync",
      "Exclusive and shared inventory options",
      "Agent coaching signals from call outcomes",
    ],
    stripLabel: "Best Practice",
    stripBody:
      "Lead with clarity and empathy: disclose the purpose of the call early, confirm consent, and avoid pressure tactics that erode trust and compliance posture.",
    stripTone: "success",
  },
  {
    id: "health",
    title: "Health Insurance",
    summary:
      "Broader health coverage demand spanning individual, family, and short-term interest with qualification rules matched to your book of business.",
    features: [
      "Product-line routing (individual, family, ancillary)",
      "Coverage gap and life-event intent signals",
      "Form, chat, and phone multi-channel intake",
      "Fraud and IVT screening on digital sources",
      "Weekly creative and offer testing cycles",
    ],
    stripLabel: "Seasonal Opportunity",
    stripBody:
      "Open enrollment, plan year changes, and employer coverage transitions create predictable demand spikes — LeadAxis paces spend to protect CPA during peaks.",
    stripTone: "navy",
  },
];

const HOME_SERVICES: VerticalCard[] = [
  {
    id: "pest",
    title: "Pest Control",
    summary:
      "Urgent and recurring pest treatments with geo-tight routing so techs get bookable jobs, not tire-kickers.",
    features: [
      "Same-day and scheduled intent filters",
      "Pest-type and property filters",
      "Service-area radius and ZIP exclusivity",
      "Call recording and booking confirmation tags",
      "Seasonal spike pacing (ants, rodents, mosquitoes)",
    ],
    stripLabel: "Compliance Note",
    stripBody:
      "Home services ads should clearly identify the business purpose of contact and honor local solicitation rules — consent and revocation apply to calls and texts alike.",
    stripTone: "indigo",
  },
  {
    id: "plumbing",
    title: "Plumbing",
    summary:
      "Emergency leaks, water heaters, and remodel projects matched to crews that can actually dispatch in-market.",
    features: [
      "Emergency vs. project intent scoring",
      "After-hours call coverage options",
      "Job-value and homeowner screening",
      "Photo/form attachments for dispatch teams",
      "No-show reduction via confirmation workflows",
    ],
    stripLabel: "Key Metrics",
    stripBody:
      "Success is measured in booked appointments, show rate, and closed job value — LeadAxis aligns media pacing to those outcomes, not click vanity metrics.",
    stripTone: "cyan",
  },
  {
    id: "electricians",
    title: "Electricians",
    summary:
      "Panel upgrades, EV chargers, and safety repairs routed to licensed teams with clear service-radius controls.",
    features: [
      "Job-type qualification (repair, install, inspect)",
      "License and territory alignment support",
      "High-intent call prioritization",
      "Lead exclusivity windows by ZIP",
      "Attribution from inquiry to booked job",
    ],
    stripLabel: "Volume Capability",
    stripBody:
      "Electric demand can surge with weather and rebate seasons; capacity-aware throttling keeps calendars full without flooding dispatch boards.",
    stripTone: "amber",
  },
  {
    id: "hvac",
    title: "HVAC",
    summary:
      "Repair, replace, and maintenance campaigns that flex with temperature spikes and equipment lifecycle demand.",
    features: [
      "Heat/cold weather surge playbooks",
      "System age and urgency screening",
      "Maintenance plan upsell-ready leads",
      "Shared vs. exclusive marketplace options",
      "Technician availability-aware pacing",
    ],
    stripLabel: "Best Practice",
    stripBody:
      "Pair weather-triggered media with honest ETA messaging and confirmed appointment windows — speed wins, but reliability protects brand reputation.",
    stripTone: "success",
  },
  {
    id: "roofing",
    title: "Roofing",
    summary:
      "Storm damage, replacements, and inspections with insurance-aware messaging and appointment-focused qualification.",
    features: [
      "Storm-track geo activation",
      "Owner-occupied and property filters",
      "Inspection vs. replacement intent paths",
      "Photo upload and damage description capture",
      "Follow-up sequences for delayed decisions",
    ],
    stripLabel: "Seasonal Opportunity",
    stripBody:
      "Hail and wind events create short, intense demand windows — pre-approved creatives and call centers ready to scale protect close rates when storms hit.",
    stripTone: "navy",
  },
];

const STRIP_STYLES: Record<StripTone, string> = {
  indigo: "border-lx-indigo/30 bg-lx-indigo/10 text-lx-indigo-700",
  cyan: "border-lx-cyan-500/40 bg-lx-cyan/10 text-lx-cyan-500",
  amber: "border-lx-amber/40 bg-lx-amber/10 text-lx-navy-900",
  success: "border-lx-success/40 bg-lx-success/10 text-lx-navy-900",
  navy: "border-lx-navy-700/20 bg-lx-navy-900/[0.04] text-lx-navy-800",
};

function hashToTab(hash: string): TabId {
  const cleaned = hash.replace(/^#/, "");
  if (cleaned === "home-services") return "home-services";
  return "insurance";
}

function AccordionCard({
  card,
  open,
  onToggle,
}: {
  card: VerticalCard;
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
        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-lx-fog/80 sm:px-6 sm:py-5"
      >
        <span>
          <span className="block font-display text-lg font-semibold text-lx-navy-900">
            {card.title}
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-lx-slate-500">
            {card.summary}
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
            <div className="space-y-4 border-t border-lx-navy-700/10 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
              <ul className="space-y-2.5">
                {card.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm text-lx-navy-800">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-lx-cyan-500"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div
                className={cn(
                  "rounded-xl border px-4 py-3 text-sm leading-relaxed",
                  STRIP_STYLES[card.stripTone],
                )}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-80">
                  {card.stripLabel}
                </p>
                <p className="mt-1.5">{card.stripBody}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function VerticalTabs() {
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState<TabId>("insurance");
  const [openId, setOpenId] = useState<string | null>(INSURANCE[0]?.id ?? null);

  const selectTab = useCallback((id: TabId) => {
    setActive(id);
    const nextCards = id === "insurance" ? INSURANCE : HOME_SERVICES;
    setOpenId(nextCards[0]?.id ?? null);
    const hash = TABS.find((t) => t.id === id)?.hash ?? "insurance";
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${hash}`);
    }
  }, []);

  useEffect(() => {
    const applyHash = () => {
      const tab = hashToTab(window.location.hash);
      setActive(tab);
      const cards = tab === "insurance" ? INSURANCE : HOME_SERVICES;
      setOpenId((prev) => {
        if (prev && cards.some((c) => c.id === prev)) return prev;
        return cards[0]?.id ?? null;
      });
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const onTabKeyDown = (e: KeyboardEvent) => {
    const idx = TABS.findIndex((t) => t.id === active);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      selectTab(TABS[(idx + 1) % TABS.length].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      selectTab(TABS[(idx - 1 + TABS.length) % TABS.length].id);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(TABS[0].id);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(TABS[TABS.length - 1].id);
    }
  };

  const cards = active === "insurance" ? INSURANCE : HOME_SERVICES;
  const activeIndex = TABS.findIndex((t) => t.id === active);

  return (
    <div>
      <div className="mx-auto mb-10 flex max-w-md justify-center">
        <div
          role="tablist"
          aria-label="Industry verticals"
          onKeyDown={onTabKeyDown}
          className="relative grid w-full grid-cols-2 rounded-2xl border border-lx-navy-700/10 bg-white p-1.5 shadow-sm"
        >
          <motion.div
            className="absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl bg-gradient-to-r from-lx-indigo to-lx-cyan shadow-md"
            initial={false}
            animate={{ left: activeIndex === 0 ? 6 : "calc(50%)" }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 380, damping: 32 }
            }
            aria-hidden="true"
          />
          {TABS.map((tab) => {
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                className={cn(
                  "relative z-10 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                  selected ? "text-white" : "text-lx-slate-500 hover:text-lx-navy-900",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {TABS.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== tab.id}
        >
          {active === tab.id ? (
            <div className="space-y-3">
              {cards.map((card, i) => (
                <Reveal key={card.id} delay={0.04 * i}>
                  <AccordionCard
                    card={card}
                    open={openId === card.id}
                    onToggle={() =>
                      setOpenId((prev) => (prev === card.id ? null : card.id))
                    }
                  />
                </Reveal>
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
