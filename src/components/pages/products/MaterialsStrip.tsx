import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { materialPillars } from "@/lib/data/products-data";

export default function MaterialsStrip() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page grid items-center gap-6 lg:grid-cols-[1.05fr_1.65fr] lg:gap-8">
        {/* Left: Leaf icon + heading + paragraph */}
        <Reveal x={-20} y={0} className="min-w-0">
          <div className="flex items-start gap-3">
            <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full bg-leaf-soft text-leaf">
              <Icon name="leaf" className="size-5" />
            </span>
            <h2 className="text-2xl font-extrabold leading-tight text-leaf-dark sm:text-3xl">
              Natural Materials.{" "}
              <span className="block text-ember">
                Responsible Manufacturing.
              </span>
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink/85">
            We focus on carefully selected, sustainably sourced materials,
            quality finishing and responsible manufacturing practices. Every
            product is developed with attention to material quality, durability
            and child safety.
          </p>
        </Reveal>

        {/* Right: Unified rounded panel (Wood planks photo on left + 4 circular icon pillars on soft green right) */}
        <Reveal x={20} y={0} delay={0.08} className="min-w-0">
          <div className="grid overflow-hidden rounded-2xl bg-leaf-soft/75 sm:grid-cols-[0.78fr_1.22fr]">
            <Media
              src="products/wood-planks.jpg"
              alt="Smoothly planed natural solid wood planks"
              className="aspect-16/10 w-full sm:aspect-auto sm:h-full"
              sizes="(max-width: 639px) 100vw, 24vw"
            />

            <RevealGroup className="grid grid-cols-2 items-center gap-4 p-5 sm:grid-cols-4 sm:gap-2 sm:px-4 sm:py-6">
              {materialPillars.map((item) => {
                const isEmber = item.accent === "ember";
                return (
                  <RevealItem
                    key={item.title}
                    className="flex flex-col items-center text-center"
                  >
                    <span
                      className={`grid size-12 place-items-center rounded-full bg-white shadow-soft ${
                        isEmber ? "text-ember" : "text-leaf"
                      }`}
                    >
                      <Icon name={item.icon} className="size-5" strokeWidth={1.7} />
                    </span>
                    <p className="mt-2.5 text-xs font-extrabold leading-snug text-leaf-dark">
                      {item.title}
                    </p>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
