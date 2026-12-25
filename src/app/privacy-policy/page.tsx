import { ShieldCheck } from "lucide-react";

import {
  LegalDocumentPage,
  type LegalHighlight,
  type LegalSection,
} from "@/components/sections/LegalDocumentPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Privacy Policy",
  "Privacy Policy of R3R NextGen (OPC) Pvt. Ltd.",
  "/privacy-policy",
);

const highlights: LegalHighlight[] = [
  {
    title: "Inquiry & Business Information",
    badge: "Direct Submission",
    accent: "leaf",
    description:
      "We collect details you voluntarily share—such as your name, company, email, phone number, project specifications, and uploaded reference files.",
    meta: "Used solely to respond to your inquiry",
  },
  {
    title: "No Unauthorized Data Selling",
    badge: "Strict Commitment",
    accent: "ember",
    description:
      "We never sell, rent, or trade your personal or business contact details to third-party marketers or external brokers.",
    meta: "Confidentiality for OEM & B2B clients",
  },
  {
    title: "Secure Communication & Storage",
    badge: "Protected",
    accent: "leaf",
    description:
      "Form submissions and attached OEM design briefs are transmitted securely and accessed only by authorized R3R NextGen personnel.",
    meta: "Need-to-know internal access",
  },
  {
    title: "Your Data Rights",
    badge: "Full Control",
    accent: "ember",
    description:
      "You may request access, correction, or deletion of your inquiry records at any time by contacting our team directly.",
    meta: `Contact: ${site.email}`,
  },
];

const sections: LegalSection[] = [
  {
    number: "01",
    heading: "Information We Collect",
    body: `When you submit a Contact or Manufacturing inquiry on ${site.short}, we collect the contact and business details you provide, including your name, email address, phone/WhatsApp number, company name, target market, product category, estimated quantity, message, and any reference documents or images you choose to attach.`,
  },
  {
    number: "02",
    heading: "How We Use Your Information",
    body: `We use the information you provide exclusively to evaluate your product or OEM/White Label requirements, prepare quotations and catalogs, coordinate sampling and logistics, and communicate with you regarding your business relationship with ${site.name}.`,
  },
  {
    number: "03",
    heading: "Confidentiality of OEM Designs & Files",
    body: "Product drawings, specifications, branding guidelines, and reference files uploaded through our inquiry forms are treated as confidential business information and are used solely to assess manufacturing feasibility and prepare proposals.",
  },
  {
    number: "04",
    heading: "Data Sharing & Service Providers",
    body: "We only share information with trusted infrastructure providers necessary to operate our website and email delivery (such as hosting and mail servers), or when required by applicable law. We do not sell personal data.",
  },
  {
    number: "05",
    heading: "Data Retention & Your Rights",
    body: `We retain business inquiry records only for as long as needed to support ongoing communications, fulfill orders, or meet legal and accounting obligations. To access, update, or request deletion of your information, email us at ${site.email}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      eyebrow="Legal & Privacy"
      eyebrowIcon={<ShieldCheck className="size-4 text-ember" aria-hidden="true" />}
      titlePrimary="Privacy"
      titleAccent="Policy"
      intro={
        <>
          This Privacy Policy explains how {site.name} collects, uses, and
          safeguards the information you share when visiting the{" "}
          <span className="font-semibold text-leaf-dark">{site.short}</span>{" "}
          website or submitting an inquiry.
        </>
      }
      imageSrc="/images/privacy-policy.svg"
      imageAlt="R3R NextGen privacy protection and data security illustration"
      overviewEyebrow="Privacy Overview"
      overviewTitlePrimary="How We Protect"
      overviewTitleAccent="Your Information"
      overviewSubtitle={`Key principles governing personal and B2B data shared with ${site.short}.`}
      highlights={highlights}
      sections={sections}
      ctaBadge="Privacy & Data Care"
      ctaTitle="Need Help With Your Data or Privacy Rights?"
      ctaRelatedLabel="Cookie Policy"
      ctaRelatedHref="/cookie-policy"
    />
  );
}
