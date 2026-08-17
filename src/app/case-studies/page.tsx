import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SITE } from "@/lib/constants";
import { CaseStudiesGrid } from "./CaseStudiesGrid";

export const metadata: Metadata = {
  title: "Case Studies & Results",
  description:
    "Illustrative LeadAxis Media case studies across Insurance, Home Services, and Programmatic — filter by vertical and explore outcomes.",
  openGraph: {
    title: `Case Studies & Results | ${SITE.name}`,
    description:
      "Explore illustrative performance outcomes across Insurance, Home Services, and Programmatic.",
    url: `${SITE.url}/case-studies`,
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Proof Points"
        title="Case Studies & Results"
        description="Explore illustrative programs across Insurance, Home Services, and Programmatic — filtered by vertical so you can find the closest match to your growth goals."
        primaryCta={{ href: "/advertisers#start-campaign", label: "Start a Campaign" }}
        secondaryCta={{ href: "/contact", label: "Talk With Us" }}
      />
      <Section>
        <CaseStudiesGrid />
      </Section>
    </>
  );
}
