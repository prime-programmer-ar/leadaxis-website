import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `PLACEHOLDER Privacy Policy for ${SITE.name}. Must be reviewed by counsel before launch.`,
  robots: { index: false, follow: false },
  openGraph: {
    title: `Privacy Policy | ${SITE.name}`,
    description: "Placeholder privacy policy — counsel must review before launch.",
    url: `${SITE.url}/privacy`,
  },
};

const SECTIONS = [
  {
    id: "introduction",
    title: "1. Introduction",
    body: [
      "PLACEHOLDER: This Privacy Policy describes how LeadAxis Media (“we,” “us,” or “our”) may collect, use, disclose, and safeguard information in connection with our websites, services, and partner programs. This text is a drafting scaffold only and is not legal advice.",
      "PLACEHOLDER: Replace this section with counsel-approved language covering the entities covered, geographic scope, and how this policy relates to partner agreements.",
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    body: [
      "PLACEHOLDER: Describe categories of personal information that may be collected (for example: contact details, company information, campaign preferences, device/log data, and communications submitted through forms).",
      "PLACEHOLDER: Clarify which data is provided directly by users, which is collected automatically, and which may be received from advertisers, publishers, or service providers.",
    ],
  },
  {
    id: "how-we-use",
    title: "3. How We Use Information",
    body: [
      "PLACEHOLDER: List permitted purposes such as responding to inquiries, operating campaigns, measuring performance, preventing fraud, maintaining security, and complying with legal obligations.",
      "PLACEHOLDER: If marketing or analytics cookies are used, describe those uses and link to any cookie preference controls once implemented.",
    ],
  },
  {
    id: "sharing",
    title: "4. Sharing & Disclosure",
    body: [
      "PLACEHOLDER: Explain when information may be shared with service providers, advertising/supply partners, professional advisors, or authorities where required by law.",
      "PLACEHOLDER: State that LeadAxis Media does not sell personal information in the colloquial sense, and define any “sale”/“share” terminology required under applicable U.S. state privacy laws if counsel determines it applies.",
    ],
  },
  {
    id: "retention-security",
    title: "5. Retention & Security",
    body: [
      "PLACEHOLDER: Describe retention principles (keep only as long as needed for stated purposes and legal requirements) and high-level security measures without overclaiming.",
      "PLACEHOLDER: Note that no method of transmission or storage is completely secure and that partners should review contractual security exhibits where applicable.",
    ],
  },
  {
    id: "your-rights",
    title: "6. Your Rights & Choices",
    body: [
      "PLACEHOLDER: Summarize rights that may apply depending on jurisdiction (access, correction, deletion, opt-out of certain processing, appeal, etc.).",
      "PLACEHOLDER: Provide a counsel-approved method to submit requests (email to privacy@ or hello@ domain) and describe verification steps at a high level.",
    ],
  },
  {
    id: "contact",
    title: "7. Contact",
    body: [
      `PLACEHOLDER: Privacy inquiries may be directed to ${SITE.email}, ${SITE.phone}, or mailed to ${SITE.hq.line1}, ${SITE.hq.line2}, ${SITE.hq.country}. This policy text remains illustrative until reviewed by counsel.`,
      "PLACEHOLDER: Include any DPO/privacy officer contact details if counsel requires them for your operating profile.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-lx-fog">
      <LegalDocument
        title="Privacy Policy"
        updatedLabel="Last updated: [PLACEHOLDER DATE] — replace before launch"
        counselNote="This page contains clearly labeled PLACEHOLDER legal text. Do not publish as final policy until qualified counsel has reviewed, revised, and approved it for LeadAxis Media’s actual practices and jurisdictions."
        sections={SECTIONS}
      />
    </div>
  );
}
