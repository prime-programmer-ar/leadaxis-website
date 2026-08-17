export type CaseStudy = {
  slug: string;
  title: string;
  clientType: string;
  vertical: "Insurance" | "Home Services" | "Programmatic";
  challenge: string;
  approach: string;
  result: string;
  narrative: string;
  stats: { label: string; value: string; numeric: number; suffix?: string }[];
  chart: { name: string; before: number; after: number }[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "national-auto-insurance-call-quality",
    title: "Qualified Auto Insurance Call Growth",
    clientType: "National Auto Insurance Carrier",
    vertical: "Insurance",
    challenge: "High call volume with inconsistent qualification and weak downstream conversion.",
    approach: "Introduced dynamic routing, live QA scoring, and geo-matched capacity controls.",
    result: "Illustrative uplift in connected qualified calls and lower wasted transfer rate.",
    narrative:
      "A national auto insurance advertiser needed predictable qualified call volume without sacrificing compliance posture. LeadAxis Media rebuilt intake filters, layered real-time QA signals, and aligned routing with carrier capacity windows. The program prioritized answer rate and transfer quality over raw dial volume.",
    stats: [
      { label: "Qualified Call Lift", value: "38%", numeric: 38, suffix: "%" },
      { label: "Transfer Waste Down", value: "22%", numeric: 22, suffix: "%" },
    ],
    chart: [
      { name: "Week 1", before: 42, after: 48 },
      { name: "Week 2", before: 44, after: 55 },
      { name: "Week 3", before: 41, after: 61 },
      { name: "Week 4", before: 45, after: 68 },
    ],
  },
  {
    slug: "medicare-season-compliant-intake",
    title: "Medicare Season Compliant Intake",
    clientType: "Regional Medicare Advantage Marketer",
    vertical: "Insurance",
    challenge: "Seasonal spikes created consent and disclosure risk across high-intent traffic.",
    approach: "Consent capture checkpoints, disclosure scripts, and DNC-aware routing windows.",
    result: "Illustrative improvement in usable lead rate while keeping compliance gates intact.",
    narrative:
      "During peak enrollment windows, volume alone is not a win. LeadAxis Media paired vertical-aware creative with consent checkpoints and revocation handling so intake quality stayed measurable when demand surged.",
    stats: [
      { label: "Usable Lead Rate", value: "27%", numeric: 27, suffix: "%" },
      { label: "Consent Capture", value: "99%", numeric: 99, suffix: "%" },
    ],
    chart: [
      { name: "Pre", before: 51, after: 51 },
      { name: "Launch", before: 53, after: 62 },
      { name: "Peak", before: 49, after: 71 },
      { name: "Post", before: 52, after: 74 },
    ],
  },
  {
    slug: "hvac-cpa-geo-precision",
    title: "HVAC CPA with Geo Precision",
    clientType: "Multi-Market HVAC Brand",
    vertical: "Home Services",
    challenge: "Spend leaked into low-intent ZIPs and after-hours inquiry noise.",
    approach: "ZIP-level pacing, schedule-aware bidding, and tighter lead validation rules.",
    result: "Illustrative CPA reduction with steadier booked-appointment conversion.",
    narrative:
      "Home services performance hinges on timing and territory. LeadAxis Media tightened geo eligibility, filtered after-hours noise, and validated intent signals before billing events so media dollars tracked closer to booked work orders.",
    stats: [
      { label: "CPA Reduction", value: "31%", numeric: 31, suffix: "%" },
      { label: "Booked Appt Rate", value: "19%", numeric: 19, suffix: "%" },
    ],
    chart: [
      { name: "M1", before: 100, after: 92 },
      { name: "M2", before: 98, after: 81 },
      { name: "M3", before: 101, after: 74 },
      { name: "M4", before: 97, after: 69 },
    ],
  },
  {
    slug: "pest-control-lead-validation",
    title: "Pest Control Lead Validation Loop",
    clientType: "National Pest Control Operator",
    vertical: "Home Services",
    challenge: "Duplicate and low-intent form fills inflated CPL reporting.",
    approach: "Multi-signal validation, duplicate suppression, and feedback-loop scoring.",
    result: "Illustrative drop in invalid leads and clearer partner scorecards.",
    narrative:
      "LeadAxis Media implemented validation gates that checked contact integrity, intent markers, and duplicate history before a lead was marked billable. Partner feedback closed the loop so quality scores improved week over week.",
    stats: [
      { label: "Invalid Lead Drop", value: "41%", numeric: 41, suffix: "%" },
      { label: "Partner Score Clarity", value: "2.4x", numeric: 2.4, suffix: "x" },
    ],
    chart: [
      { name: "W1", before: 28, after: 24 },
      { name: "W2", before: 27, after: 19 },
      { name: "W3", before: 29, after: 15 },
      { name: "W4", before: 26, after: 12 },
    ],
  },
  {
    slug: "programmatic-ivt-viewability",
    title: "Programmatic IVT & Viewability Lift",
    clientType: "Enterprise Demand Brand",
    vertical: "Programmatic",
    challenge: "Display and CTV spend was diluted by IVT and weak viewability.",
    approach: "Pre-bid filters, inventory scoring, and PMP packaging with QA thresholds.",
    result: "Illustrative IVT reduction and stronger viewability on prioritized inventory.",
    narrative:
      "On the programmatic side, LeadAxis Media applied pre-bid quality filters and partner scorecards across display and CTV. Private marketplace packages were paced against viewability and IVT thresholds rather than raw reach.",
    stats: [
      { label: "IVT Reduction", value: "52%", numeric: 52, suffix: "%" },
      { label: "Viewability", value: "78%", numeric: 78, suffix: "%" },
    ],
    chart: [
      { name: "Q1", before: 58, after: 64 },
      { name: "Q2", before: 57, after: 70 },
      { name: "Q3", before: 59, after: 75 },
      { name: "Q4", before: 56, after: 78 },
    ],
  },
  {
    slug: "roofing-seasonal-demand",
    title: "Roofing Seasonal Demand Capture",
    clientType: "Regional Roofing Network",
    vertical: "Home Services",
    challenge: "Storm-driven spikes created unpredictable lead quality and capacity strain.",
    approach: "Weather-aware pacing, capacity caps, and qualification scripts for urgency intent.",
    result: "Illustrative smoother weekly CPL and better installer utilization.",
    narrative:
      "LeadAxis Media treated weather-driven demand as a capacity problem as much as a media problem. Pacing rules and qualification scripts kept urgent inquiries flowing to markets that could actually fulfill service.",
    stats: [
      { label: "CPL Volatility Down", value: "34%", numeric: 34, suffix: "%" },
      { label: "Utilization Lift", value: "18%", numeric: 18, suffix: "%" },
    ],
    chart: [
      { name: "Storm", before: 120, after: 110 },
      { name: "Wk+1", before: 95, after: 88 },
      { name: "Wk+2", before: 88, after: 76 },
      { name: "Wk+3", before: 90, after: 72 },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
