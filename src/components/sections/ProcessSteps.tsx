"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "../ui/SectionHeading";
import Icon from "../ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";

import { process } from "@/lib/site";

export function ProcessSteps() {
  return (
    <section className="overflow-hidden bg-[#F8F3E7]">
      <div className="section-y relative isolate mx-auto max-w-[90rem] overflow-hidden lg:pb-0">
        <Image
          src="/images/process-bg.png"
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1440px"
          priority={false}
          className="-z-20 hidden object-cover object-center sm:object-[center_40%] lg:block lg:object-center"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-32 bg-linear-to-b from-transparent via-[#F8F3E7]/80 to-[#F8F3E7] sm:h-48 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-16 bg-gradient-to-r from-[#F8F3E7] to-transparent 2xl:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-16 bg-gradient-to-l from-[#F8F3E7] to-transparent 2xl:block"
        />

        <div className="container-page relative z-10">
          <Reveal y={24}>
            <SectionHeading
              eyebrow="Our Process"
              title={
                <>
                  From Concept <span className="text-ember">to Creation</span>
                </>
              }
              text="A structured product development and manufacturing process to ensure quality, safety and innovation."
            />
          </Reveal>

          <RevealGroup className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 px-2 sm:grid-cols-4 sm:gap-x-5 sm:gap-y-10 sm:px-4 lg:flex lg:items-start lg:justify-between lg:gap-x-3 lg:bg-[#F8F3E7] lg:pb-14">
            {process.map((step, index) => (
              <RevealItem key={step.title} className="relative flex h-full min-w-0 items-start justify-center lg:flex-1">
                <div className="relative flex h-full w-full flex-col items-center gap-3 text-center">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-ember/30 bg-white text-ember shadow-soft sm:size-16 lg:size-20">
                    <Icon name={step.icon} className="size-7 sm:size-8 lg:size-9" />
                  </span>

                  <span className="max-w-full text-xs font-semibold leading-snug sm:text-sm">
                    {step.title}
                  </span>
                </div>

                {index < process.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-8 hidden size-4 shrink-0 text-ember/60 xl:block"
                  />
                )}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
