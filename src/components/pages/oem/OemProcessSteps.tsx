import { Fragment } from "react";
import { ChevronRight } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { oemJourneySteps } from "@/lib/data/oem-data";

export default function OemProcessSteps() {
  return (
    <section className="section-y bg-white">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            title={
              <>
                Our <span className="text-ember">OEM Manufacturing</span>{" "}
                Process
              </>
            }
            titleColor="text-leaf-dark"
            text="From idea to ready products, we manage the complete manufacturing journey."
          />
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 lg:flex lg:items-stretch lg:gap-1.5">
          {oemJourneySteps.map((item, idx) => {
            const isLeaf = item.accent === "leaf";
            return (
              <Fragment key={item.step}>
                <RevealItem className="flex-1">
                  <article className="relative flex h-full flex-col items-center justify-center rounded-2xl border border-leaf-dark/10 bg-[#fdfbf7] px-3 pb-4 pt-7 text-center shadow-soft">
                    {/* Floating top step badge */}
                    <span
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-xs font-extrabold text-white shadow-sm ${
                        isLeaf ? "bg-leaf" : "bg-ember"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className={isLeaf ? "text-leaf" : "text-ember"}>
                      <Icon
                        name={item.icon}
                        className="size-7"
                        strokeWidth={1.6}
                      />
                    </span>
                    <h3 className="mt-2.5 text-xs font-extrabold leading-snug text-leaf-dark sm:text-[13px]">
                      {item.title}
                    </h3>
                  </article>
                </RevealItem>

                {idx < oemJourneySteps.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="hidden size-4 shrink-0 self-center text-leaf-dark/60 lg:block"
                  />
                )}
              </Fragment>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
