import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Mail, ShieldCheck } from "lucide-react";

import { site } from "@/lib/site";

export type LegalHighlight = {
  title: string;
  badge: string;
  accent: "leaf" | "ember";
  description: string;
  meta?: string;
};

export type LegalSection = {
  number: string;
  heading: string;
  body: string;
};

type LegalDocumentPageProps = {
  eyebrow: string;
  eyebrowIcon: ReactNode;
  titlePrimary: string;
  titleAccent: string;
  intro: ReactNode;
  lastUpdated?: string;
  imageSrc: string;
  imageAlt: string;
  overviewEyebrow: string;
  overviewTitlePrimary: string;
  overviewTitleAccent: string;
  overviewSubtitle: string;
  highlights: LegalHighlight[];
  sections: LegalSection[];
  ctaBadge: string;
  ctaTitle: string;
  ctaRelatedLabel: string;
  ctaRelatedHref: string;
};

export function LegalDocumentPage({
  eyebrow,
  eyebrowIcon,
  titlePrimary,
  titleAccent,
  intro,
  lastUpdated = "December 2026",
  imageSrc,
  imageAlt,
  overviewEyebrow,
  overviewTitlePrimary,
  overviewTitleAccent,
  overviewSubtitle,
  highlights,
  sections,
  ctaBadge,
  ctaTitle,
  ctaRelatedLabel,
  ctaRelatedHref,
}: LegalDocumentPageProps) {
  return (
    <div className="bg-cream">
      {/* Compact Hero Band with Illustration */}
      <section className="border-b border-sand bg-linear-to-b from-sand to-cream py-6 sm:py-8 lg:py-9">
        <div className="container-page">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-col items-start gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-leaf-dark uppercase">
                  {eyebrowIcon}
                  <span>{eyebrow}</span>
                </span>
                <span className="h-1 w-12 rounded-full bg-ember" />
              </div>

              <h1 className="mt-3 text-3xl font-extrabold text-leaf-dark sm:text-4xl md:text-5xl">
                {titlePrimary}{" "}
                <span className="text-ember">{titleAccent}</span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {intro}
              </p>

              <p className="mt-2.5 text-xs font-semibold text-leaf">
                Last updated: {lastUpdated}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[560/360] w-full max-w-[260px] sm:max-w-[300px] lg:ml-auto lg:mr-0">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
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
        {/* Highlights Overview */}
        <div>
          <span className="text-xs font-bold tracking-[0.16em] text-leaf uppercase">
            {overviewEyebrow}
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold text-leaf-dark sm:text-3xl">
            {overviewTitlePrimary}{" "}
            <span className="text-ember">{overviewTitleAccent}</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            {overviewSubtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-leaf-dark/15 pt-8 md:grid-cols-2">
            {highlights.map((item) => {
              const isEmber = item.accent === "ember";
              return (
                <div
                  key={item.title}
                  className="flex flex-col justify-between border-b border-sand pb-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-leaf-dark">
                        {item.title}
                      </h3>
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                          isEmber
                            ? "bg-ember-soft text-ember-dark"
                            : "bg-leaf-soft text-leaf-dark"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                  {item.meta && (
                    <p className="mt-3 text-xs font-semibold text-leaf">
                      {item.meta}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Policy Sections */}
        <div className="mt-14 space-y-8">
          {sections.map((section) => (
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
              <span>{ctaBadge}</span>
            </div>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              {ctaTitle}
            </h2>

            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/85">
              Review our{" "}
              <Link
                href={ctaRelatedHref}
                className="font-semibold text-ember-soft underline underline-offset-4 hover:text-white"
              >
                {ctaRelatedLabel}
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
