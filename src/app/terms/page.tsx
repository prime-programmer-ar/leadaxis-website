import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `PLACEHOLDER Terms of Use for ${SITE.name}. Must be reviewed by counsel before launch.`,
  robots: { index: false, follow: false },
  openGraph: {
    title: `Terms of Use | ${SITE.name}`,
    description: "Placeholder terms of use — counsel must review before launch.",
    url: `${SITE.url}/terms`,
  },
};

const SECTIONS = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    body: [
      "PLACEHOLDER: By accessing or using the LeadAxis Media website and related online materials, you agree to these Terms of Use. If you do not agree, do not use the site. This draft is a scaffolding document only and is not legal advice.",
      "PLACEHOLDER: Counsel should define the contracting entity, effective date, and whether additional order forms or partner agreements control in the event of conflict.",
    ],
  },
  {
    id: "site-use",
    title: "2. Permitted Use of the Site",
    body: [
      "PLACEHOLDER: Describe permitted informational and business-development uses of the website, including browsing public pages and submitting contact forms for legitimate inquiries.",
      "PLACEHOLDER: Prohibit scraping, reverse engineering, interference with site security, misrepresentation of identity, and unauthorized automated access where counsel recommends.",
    ],
  },
  {
    id: "intellectual-property",
    title: "3. Intellectual Property",
    body: [
      "PLACEHOLDER: State that LeadAxis Media names, logos, copy, graphics, and site design are protected by intellectual property laws and may not be copied or used without prior written permission, except as allowed by fair use or other applicable law.",
      "PLACEHOLDER: Clarify ownership of any materials submitted through forms and whether feedback may be used without obligation.",
    ],
  },
  {
    id: "disclaimers",
    title: "4. Disclaimers",
    body: [
      "PLACEHOLDER: Website content is provided for general information. Case study figures, recognition badges, and metrics marked as illustrative are examples for design and storytelling and are not warranties of future performance.",
      "PLACEHOLDER: Counsel should insert appropriate “as is” / “as available” disclaimer language and any jurisdiction-specific limitations on disclaimers.",
    ],
  },
  {
    id: "limitation",
    title: "5. Limitation of Liability",
    body: [
      "PLACEHOLDER: Insert counsel-approved limitation of liability, including categories of damages excluded and any liability caps appropriate for a marketing website versus commercial services agreements.",
      "PLACEHOLDER: Clarify that campaign delivery, pricing, and service-level commitments are governed by separate executed agreements, not these website Terms alone.",
    ],
  },
  {
    id: "governing-law",
    title: "6. Governing Law",
    body: [
      "PLACEHOLDER: Specify governing law and venue (for example, a U.S. state) after counsel confirms the correct jurisdiction for LeadAxis Media’s entity structure.",
      "PLACEHOLDER: Address dispute resolution preferences (courts vs. arbitration) only after legal review.",
    ],
  },
  {
    id: "changes-contact",
    title: "7. Changes & Contact",
    body: [
      "PLACEHOLDER: We may update these Terms from time to time. The “Last updated” date will change when a revised version is posted. Material updates should follow counsel’s notice recommendations.",
      `PLACEHOLDER: Questions about these Terms may be sent to ${SITE.email}, ${SITE.phone}, or mailed to ${SITE.hq.line1}, ${SITE.hq.line2}, ${SITE.hq.country}. This terms text remains illustrative until reviewed by counsel.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="bg-lx-fog">
      <LegalDocument
        title="Terms of Use"
        updatedLabel="Last updated: [PLACEHOLDER DATE] — replace before launch"
        counselNote="This page contains clearly labeled PLACEHOLDER legal text. Do not publish as final terms until qualified counsel has reviewed, revised, and approved it for LeadAxis Media."
        sections={SECTIONS}
      />
    </div>
  );
}
