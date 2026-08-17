import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE } from "@/lib/constants";

const STATIC_ROUTES = [
  "",
  "/about",
  "/advertisers",
  "/supply-partners",
  "/verticals",
  "/programmatic",
  "/compliance",
  "/case-studies",
  "/contact",
  "/privacy",
  "/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contact" || route === "/advertisers" ? 0.9 : 0.7,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = CASE_STUDIES.map((study) => ({
    url: `${SITE.url}/case-studies/${study.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...caseStudyEntries];
}
