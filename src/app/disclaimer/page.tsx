import { Info } from "lucide-react";

import {
  LegalDocumentPage,
  type LegalHighlight,
  type LegalSection,
} from "@/components/sections/LegalDocumentPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Disclaimer",
  "Website Disclaimer for R3R NextGen (OPC) Pvt. Ltd.",
  "/disclaimer",
);

const highlights: LegalHighlight[] = [
  {
    title: "General Informational Purpose",
    badge: "Reference Only",
    accent: "leaf",
    description:
      "Content across product pages, manufacturing guides, and blog articles is published for general B2B and informational purposes.",
    meta: "Verify specifics via formal quote",
  },
  {
    title: "Natural Wood Variations",
    badge: "Handcrafted Material",
    accent: "ember",
    description:
      "Because wooden toys and furniture are crafted from natural timber, subtle variations in wood grain, tone, and texture are inherent and expected.",
    meta: "Each wooden piece is naturally unique",
  },
  {
    title: "Compliance & Regional Standards",
    badge: "Market-Specific",
    accent: "leaf",
    description:
      "Certifications and testing (EN-71, ASTM, CE, BIS, FSC) apply per product specification and destination market requirements confirmed on order.",
    meta: "Confirmed in product test reports",
  },
  {
    title: "External Links & Third Parties",
    badge: "Independent Sites",
    accent: "ember",
    description:
      "Links to third-party resources or logistics/compliance references are provided for convenience and do not imply endorsement.",
    meta: "Governed by their own policies",
  },
];

const sections: LegalSection[] = [
  {
    number: "01",
    heading: "Accuracy of Information",
    body: `${site.name} makes every reasonable effort to ensure that information presented on the ${site.short} website is accurate and up to date. However, we make no express or implied warranties regarding completeness, reliability, or suitability for a particular purpose.`,
  },
  {
    number: "02",
    heading: "Product Imagery & Natural Timber",
    body: "Product visuals, mockups, and packaging examples are shown for illustrative reference. Actual colors, grain patterns, and finishes may vary slightly due to screen calibration, lighting, and the organic nature of sustainably sourced wood.",
  },
  {
    number: "03",
    heading: "Safety, Age Grading & Compliance",
    body: "All toy safety markings, age recommendations, and export compliance certifications are finalized per SKU during sampling and quality inspection. Buyers and distributors are responsible for confirming destination-country import and labeling requirements prior to production.",
  },
  {
    number: "04",
    heading: "External Links Disclaimer",
    body: `The ${site.short} website may occasionally reference external sites, standards bodies, or industry articles. We do not control and are not responsible for the content, availability, or privacy practices of any external websites.`,
  },
  {
    number: "05",
    heading: "No Professional or Legal Advice",
    body: "Articles published in our Blog & Insights section are intended for general educational and industry discussion only and should not be relied upon as legal, customs, or regulatory advice.",
  },
];

export default function DisclaimerPage() {
  return (
    <LegalDocumentPage
      eyebrow="Legal Notice"
      eyebrowIcon={<Info className="size-4 text-ember" aria-hidden="true" />}
      titlePrimary="Website"
      titleAccent="Disclaimer"
      intro={
        <>
          Important notices regarding product information, natural wood
          materials, compliance standards, and general content published on the{" "}
          <span className="font-semibold text-leaf-dark">{site.short}</span>{" "}
          website by {site.name}.
        </>
      }
      imageSrc="/images/disclaimer.svg"
      imageAlt="R3R NextGen disclaimer notice and clarity illustration"
      overviewEyebrow="Notice Overview"
      overviewTitlePrimary="Important"
      overviewTitleAccent="Clarifications"
      overviewSubtitle={`Key points to keep in mind when reviewing product ranges and guides on ${site.short}.`}
      highlights={highlights}
      sections={sections}
      ctaBadge="Clarity & Support"
      ctaTitle="Need Official Product Specs or Compliance Docs?"
      ctaRelatedLabel="Terms & Conditions"
      ctaRelatedHref="/terms-and-conditions"
    />
  );
}
