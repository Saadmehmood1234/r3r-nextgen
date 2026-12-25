import Image from "next/image";
import Link from "next/link";
import { Cookie, Mail, ShieldCheck } from "lucide-react";

import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta(
  "Cookie Policy",
  "Cookie Policy explaining how R3R NextGen (OPC) Pvt. Ltd. uses cookies and similar technologies.",
  "/cookie-policy",
);

const cookieCategories = [
  {
    name: "Strictly Necessary Cookies",
    status: "Always Active",
    accent: "leaf" as const,
    purpose:
      "Required for core website functionality, security, form submission, and page navigation. These cannot be switched off.",
    duration: "Session / up to 1 year",
  },
  {
    name: "Functional & Preference Cookies",
    status: "Optional",
    accent: "ember" as const,
    purpose:
      "Remember your site preferences (such as language, region, or inquiry form progress) to provide a smoother browsing experience.",
    duration: "Up to 12 months",
  },
  {
    name: "Analytics & Performance Cookies",
    status: "Optional",
    accent: "leaf" as const,
    purpose:
      "Help us understand how visitors interact with our product pages, OEM resources, and blog articles so we can improve site performance.",
    duration: "Up to 24 months",
  },
  {
    name: "Marketing & Attribution Cookies",
    status: "Optional",
    accent: "ember" as const,
    purpose:
      "Used only if enabled to measure the effectiveness of B2B campaigns and ensure relevant trade and catalog information reaches interested buyers.",
    duration: "Up to 12 months",
  },
];

const policySections = [
  {
    number: "01",
    heading: "What Are Cookies?",
    body: "Cookies are small text files stored on your browser or device when you visit a website. They help websites remember your actions and preferences, keep forms secure, and improve performance across visits.",
  },
  {
    number: "02",
    heading: `How ${site.short} Uses Cookies`,
    body: "We use cookies responsibly to keep our website fast, secure, and reliable, to process B2B and OEM inquiry forms smoothly, and—where permitted—to understand which product categories and guides are most helpful to our domestic and international visitors.",
  },
  {
    number: "03",
    heading: "Third-Party Services",
    body: "Some pages on our website may load content or services from trusted third-party providers (such as media CDNs, headless CMS assets, or analytics tools if activated). These third parties may set their own cookies in accordance with their respective privacy and cookie policies.",
  },
  {
    number: "04",
    heading: "Managing & Disabling Cookies",
    body: "You can control, restrict, or delete cookies at any time through your browser settings (Chrome, Safari, Firefox, Edge). Please note that disabling strictly necessary cookies may affect certain features such as form submissions or page navigation.",
  },
  {
    number: "05",
    heading: "Updates to This Policy",
    body: "We may update this Cookie Policy from time to time to reflect changes in technology, applicable regulations (including GDPR and ePrivacy requirements for EU/UK visitors), or our website services. Any revisions will be posted on this page with an updated effective date.",
  },
];

export default function CookiePolicyPage() {
  return (
    <div className="bg-cream">
      {/* Hero Band with Illustration */}
      <section className="border-b border-sand bg-linear-to-b from-sand to-cream py-6 sm:py-8 lg:py-9">
        <div className="container-page">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-col items-start gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-leaf-dark uppercase">
                  <Cookie className="size-4 text-ember" aria-hidden="true" />
                  <span>Legal &amp; Privacy</span>
                </span>
                <span className="h-1 w-12 rounded-full bg-ember" />
              </div>

              <h1 className="mt-3 text-3xl font-extrabold text-leaf-dark sm:text-4xl md:text-5xl">
                Cookie <span className="text-ember">Policy</span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                This Cookie Policy explains how {site.name} uses cookies and
                similar technologies when you visit the{" "}
                <span className="font-semibold text-leaf-dark">
                  {site.short}
                </span>{" "}
                website.
              </p>

              <p className="mt-2.5 text-xs font-semibold text-leaf">
                Last updated: December 2026
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[560/360] w-full max-w-[260px] sm:max-w-[300px] lg:ml-auto lg:mr-0">
                <Image
                  src="/images/cookie-policy.svg"
                  alt="R3R NextGen privacy shield and cookie preferences illustration"
                  fill
                  priority
                  sizes="(max-width: 1024px) 260px, 300px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content — aligned cleanly to container-page width */}
      <section className="container-page py-8 sm:py-12">
        {/* Categories Overview (Clean editorial table/grid, no nested cards) */}
        <div>
          <span className="text-xs font-bold tracking-[0.16em] text-leaf uppercase">
            Cookie Overview
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold text-leaf-dark sm:text-3xl">
            Categories of Cookies <span className="text-ember">We May Use</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            A transparent breakdown of the cookie types used across {site.short}{" "}
            and their typical retention periods.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-leaf-dark/15 pt-8 md:grid-cols-2">
            {cookieCategories.map((cat) => {
              const isEmber = cat.accent === "ember";
              return (
                <div
                  key={cat.name}
                  className="flex flex-col justify-between border-b border-sand pb-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-leaf-dark">
                        {cat.name}
                      </h3>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                          isEmber
                            ? "bg-ember-soft text-ember-dark"
                            : "bg-leaf-soft text-leaf-dark"
                        }`}
                      >
                        {cat.status}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {cat.purpose}
                    </p>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-leaf">
                    Typical duration: {cat.duration}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Policy Details (Clean typographic sections aligned with heading) */}
        <div className="mt-14 space-y-8">
          {policySections.map((section) => (
            <section
              key={section.number}
              className="grid gap-3 border-b border-leaf-dark/10 pb-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <span className="text-xs font-bold tracking-[0.16em] text-ember">
                  {section.number}
                </span>
                <h2 className="mt-1 text-lg font-bold text-leaf-dark sm:text-xl">
                  {section.heading}
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {section.body}
                </p>
              </div>
            </section>
          ))}
        </div>

        {/* Bottom Contact CTA Banner */}
        <div className="relative isolate mt-12 overflow-hidden rounded-2xl bg-[#0d4228] text-white shadow-soft">
          {/* Desktop & tablet right-anchored wooden toys visual */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden md:block md:w-[58%] lg:w-[60%]"
          >
            <Image
              src="/images/oem/cta.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 0px, (max-width: 1440px) 60vw, 860px"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#0d4228] via-[#0d4228]/80 via-25% to-transparent" />
          </div>

          <div className="relative z-10 flex flex-col justify-center px-6 py-8 sm:px-8 md:min-h-56 md:max-w-[52%] md:px-10 md:py-9 lg:px-12">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-ember-soft">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              <span>Privacy &amp; Compliance</span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Questions About Cookies or Privacy?
            </h2>

            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/85">
              Review our{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-ember-soft underline underline-offset-4 hover:text-white"
              >
                Privacy Policy
              </Link>{" "}
              or reach out directly to the {site.short} team.
            </p>

            <div className="mt-5">
              <a href={`mailto:${site.email}`} className="btn-primary">
                <Mail className="size-4" aria-hidden="true" />
                <span>{site.email}</span>
              </a>
            </div>
          </div>

          {/* Mobile uncropped visual below text */}
          <div className="relative aspect-5/2 w-full md:hidden">
            <Image
              src="/images/oem/cta.jpg"
              alt="Handcrafted wooden toys by R3R NextGen"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
