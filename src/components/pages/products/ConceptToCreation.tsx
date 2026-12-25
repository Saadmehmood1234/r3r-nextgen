import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { conceptStages } from "@/lib/data/products-data";

export default function ConceptToCreation() {
  return (
    <section className="section-y bg-white/60">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[0.9fr_1.65fr] lg:gap-10">
        <Reveal x={-20} y={0} className="min-w-0">
          <h2 className="text-2xl font-extrabold leading-tight text-leaf-dark sm:text-3xl">
            From Concept{" "}
            <span className="text-ember">to Creation</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/85">
            Our end-to-end manufacturing capabilities bring ideas to life with
            precision, quality and consistency. We support every stage, from
            product development to final packaging, for domestic and global
            clients.
          </p>
        </Reveal>

        <RevealGroup className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:flex lg:items-start lg:justify-between lg:gap-2">
          {conceptStages.map((stage, i) => (
            <Fragment key={stage.title}>
              <RevealItem className="flex flex-col items-center text-center lg:flex-1">
                <Media
                  src={stage.img}
                  alt={stage.title}
                  className="aspect-square w-24 rounded-full border-2 border-leaf/25 shadow-soft sm:w-28"
                  sizes="112px"
                />
                <p className="mt-2.5 max-w-28 text-xs font-extrabold leading-snug text-leaf-dark">
                  {stage.title}
                </p>
              </RevealItem>
              {i < conceptStages.length - 1 && (
                <ArrowRight
                  aria-hidden
                  className="mt-12 hidden size-4 shrink-0 text-ember lg:block"
                />
              )}
            </Fragment>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
