import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { VerticalTabs } from "./VerticalTabs";

export const metadata: Metadata = {
  title: "Industry Verticals",
  description:
    "LeadAxis Media performance programs for Insurance and Home Services — Medicare, ACA, auto, final expense, pest, plumbing, HVAC, roofing, and more.",
};

export default function VerticalsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Industry Verticals"
        description="Specialized call, lead, and acquisition programs for Insurance and Home Services — built around qualification, timing, and compliance-aware delivery."
        dark
        primaryCta={{ href: "/advertisers", label: "Advertise With Us" }}
        secondaryCta={{ href: "/contact", label: "Talk to Sales" }}
      />

      <Section>
        <SectionHeading
          eyebrow="Choose Your Focus"
          title="Campaigns tuned to how buyers actually convert"
          description="Switch between Insurance and Home Services to explore category playbooks, feature checklists, and the operational notes that keep quality consistent at scale."
        />
        <VerticalTabs />
      </Section>

      <Section dark className="bg-lx-ink">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to Scale Your Campaigns?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-lx-slate-300 sm:text-lg">
              Whether you need enrollment-season insurance volume or bookable home-service jobs,
              LeadAxis Media builds the intake, routing, and measurement layer around your goals.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/advertisers" size="lg">
                Partner as an Advertiser
              </Button>
              <Button href="/contact" size="lg" variant="secondary">
                Contact Our Team
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
