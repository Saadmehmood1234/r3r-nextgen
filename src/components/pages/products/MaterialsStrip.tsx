import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { materialPillars } from "@/lib/data/products-data";

export default function MaterialsStrip() {
  return (
    <section className="section-y bg-leaf-soft/60">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1.15fr_0.9fr_1.2fr] lg:gap-10">
        <Reveal x={-20} y={0} className="min-w-0">
          <SectionHeading
            title={
              <>
                Natural Materials.{" "}
                <span className="block text-ember">
                  Responsible Manufacturing.
                </span>
              </>
            }
            titleColor="text-leaf-dark"
            text="We focus on carefully selected, sustainably sourced materials, quality finishing and responsible manufacturing practices. Every product is developed with attention to material quality, durability and child safety."
          />
        </Reveal>

        <Reveal y={20} delay={0.08} className="min-w-0">
          <Media
            src="products/wood-planks.jpg"
            alt="Smoothly planed natural solid wood planks"
            className="aspect-3/2 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 28vw"
          />
        </Reveal>

        <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {materialPillars.map((item) => {
            const isEmber = item.accent === "ember";
            return (
              <RevealItem key={item.title} className="h-full">
                <div className="card flex h-full flex-col items-center justify-center p-4 text-center">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full ${
                      isEmber
                        ? "bg-ember-soft text-ember"
                        : "bg-leaf-soft text-leaf"
                    }`}
                  >
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-2.5 text-xs font-extrabold leading-snug text-leaf-dark">
                    {item.title}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
