import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/data/oem-white-label-data";

export default function OemProcess({
  title,
}: {
  title?: ReactNode;
} = {}) {
  return (
    <section className="section-y bg-sand/40">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            eyebrow="How It Works"
            title={
              title ?? (
                <>
                  Our OEM{" "}
                  <span className="text-ember">Manufacturing Process</span>
                </>
              )
            }
            text="A structured and transparent product development and manufacturing process to ensure quality, safety and innovation."
          />
        </Reveal>

        <RevealGroup className="relative mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
          <span
            aria-hidden
            className="absolute left-[7%] right-[7%] top-4 hidden h-px bg-leaf-dark/20 lg:block"
          />
          {processSteps.map((s, i) => {
            const isLeaf = i % 2 === 0;
            return (
              <RevealItem
                key={s.title}
                className="relative flex flex-col items-center text-center"
              >
                <span
                  className={`relative z-10 grid h-8 w-8 place-items-center rounded-full text-xs font-extrabold text-white ${
                    isLeaf ? "bg-leaf-dark" : "bg-ember"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`mt-4 ${isLeaf ? "text-leaf" : "text-ember"}`}>
                  <Icon name={s.icon} className="h-9 w-9" strokeWidth={1.4} />
                </span>
                <h3 className="mt-3 text-sm font-extrabold leading-tight text-ink">
                  {s.title}
                </h3>
                <p className="mt-1.5 max-w-44 text-xs leading-relaxed text-muted">
                  {s.text}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
