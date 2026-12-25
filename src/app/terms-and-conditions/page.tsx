import { FileText } from "lucide-react";

import {
  LegalDocumentPage,
  type LegalHighlight,
  type LegalSection,
} from "@/components/sections/LegalDocumentPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Terms & Conditions",
  "Terms and Conditions governing use of the R3R NextGen (OPC) Pvt. Ltd. website and inquiries.",
  "/terms-and-conditions",
);

const highlights: LegalHighlight[] = [
  {
    title: "Website & Catalog Information",
    badge: "General Use",
    accent: "leaf",
    description:
      "All product descriptions, specifications, and imagery are provided for general B2B reference and may be customized per order.",
    meta: "Subject to final quotation",
  },
  {
    title: "OEM & Commercial Agreements",
    badge: "Formal Orders",
    accent: "ember",
    description:
      "Manufacturing timelines, MOQs, pricing, Incoterms, and payment schedules are confirmed exclusively via written quotations and purchase orders.",
    meta: "Confirmed in writing before production",
  },
  {
    title: "Intellectual Property",
    badge: "Protected",
    accent: "leaf",
    description:
      "All R3R NextGen brand marks, original product photography, copy, and website assets remain the property of R3R NextGen (OPC) Pvt. Ltd.",
    meta: "No unauthorized reproduction",
  },
  {
    title: "Governing Jurisdiction",
    badge: "India",
    accent: "ember",
    description:
      "These terms are governed by the laws of India, with disputes subject to the jurisdiction of competent courts in Uttar Pradesh / NCR.",
    meta: "Greater Noida, India",
  },
];

const sections: LegalSection[] = [
  {
    number: "01",
    heading: "Acceptance of Terms",
    body: `By accessing or using the ${site.short} website, you agree to comply with these Terms & Conditions and all applicable laws. If you do not agree with any part of these terms, please refrain from using the website.`,
  },
  {
    number: "02",
    heading: "Product Specifications & Quotations",
    body: "Product categories, dimensions, wood finishes, and packaging shown on this website are indicative. Final specifications, safety testing requirements (such as EN-71, ASTM, CE, or BIS), pricing, and delivery schedules are finalized in formal written quotations or contracts.",
  },
  {
    number: "03",
    heading: "OEM & White Label Inquiries",
    body: "Submitting an inquiry form does not create a binding manufacturing contract until both parties execute a written purchase order or agreement. Clients submitting custom artwork or trademarks warrant that they hold the rights to authorize manufacturing under those marks.",
  },
  {
    number: "04",
    heading: "Intellectual Property Rights",
    body: `Unless otherwise stated, ${site.name} owns all intellectual property rights in the website design, logos, text, graphics, and original media. You may view and share links for legitimate business evaluation, but you may not republish or exploit site materials commercially without prior written consent.`,
  },
  {
    number: "05",
    heading: "Limitation of Liability & Updates",
    body: `While we strive to keep all website content accurate and available, ${site.short} is provided on an "as is" basis without warranties of uninterrupted availability. We may revise these Terms & Conditions at any time by updating this page.`,
  },
];

export default function TermsAndConditionsPage() {
  
  return (
    <LegalDocumentPage
      eyebrow="Legal & Terms"
      eyebrowIcon={<FileText className="size-4 text-ember" aria-hidden="true" />}
      titlePrimary="Terms &"
      titleAccent="Conditions"
      intro={
        <>
          These Terms &amp; Conditions govern your access to and use of the{" "}
          <span className="font-semibold text-leaf-dark">{site.short}</span>{" "}
          website and business inquiry services provided by {site.name}.
        </>
      }
      imageSrc="/images/terms.svg"
      imageAlt="R3R NextGen terms and commercial agreement illustration"
      overviewEyebrow="Terms Overview"
      overviewTitlePrimary="Key Terms"
      overviewTitleAccent="at a Glance"
      overviewSubtitle={`A clear summary of the guidelines that apply when exploring or doing business with ${site.short}.`}
      highlights={highlights}
      sections={sections}
      ctaBadge="Commercial & Legal"
      ctaTitle="Have Questions About Our Terms or Trade Policies?"
      ctaRelatedLabel="Privacy Policy"
      ctaRelatedHref="/privacy-policy"
    />
  );
}
