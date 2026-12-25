import { Fragment } from "react";
import { ChevronRight } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whiteLabelSteps } from "@/lib/data/white-label-data";

export default function WhiteLabelProcess() {
  return (
    <section className="section-y bg-white">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            title={
              <>
                How Our{" "}
                <span className="text-ember">White Label Process</span> Works
              </>
            }
            titleColor="text-leaf-dark"
            text="A simple and efficient process to get your branded products to market."
          />
        </Reveal>

        <RevealGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-2.5">
          {whiteLabelSteps.map((item, idx) => {
            const isLeaf = item.accent === "leaf";
            return (
              <Fragment key={item.step}>
                <RevealItem className="flex-1">
                  <article className="relative flex h-full flex-col items-center rounded-2xl border border-leaf-dark/10 bg-[#fdfbf7] px-4 pb-5 pt-8 text-center shadow-soft">
                    {/* Floating top step pill overlapping top border */}
                    <span
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-3.5 py-0.5 text-xs font-extrabold text-white shadow-sm ${
                        isLeaf ? "bg-leaf" : "bg-ember"
                      }`}
                    >
                      {item.step}
                    </span>

                    <span
                      className={isLeaf ? "text-leaf" : "text-ember"}
                    >
                      <Icon
                        name={item.icon}
                        className="size-8"
                        strokeWidth={1.6}
                      />
                    </span>

                    <h3 className="mt-3 text-sm font-extrabold leading-snug text-leaf-dark">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </article>
                </RevealItem>

                {idx < whiteLabelSteps.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="hidden size-5 shrink-0 self-center text-leaf-dark/60 lg:block"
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
