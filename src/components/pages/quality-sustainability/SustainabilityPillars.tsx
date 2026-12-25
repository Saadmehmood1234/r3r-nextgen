import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { sustainabilityPillars } from "@/lib/data/quality-sustainability-data";

export default function SustainabilityPillars() {
  return (
    <section className="section-y bg-white/60">
      <div className="container-page">
        <Reveal y={16}>
          <div className="flex items-center justify-center gap-4 text-center">
            <span
              className="hidden h-0.5 flex-1 max-w-28 rounded-full bg-leaf/40 sm:block"
              aria-hidden
            />
            <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-leaf-dark sm:text-sm">
              Our Sustainability Pillars
            </h2>
            <span
              className="hidden h-0.5 flex-1 max-w-28 rounded-full bg-ember/50 sm:block"
              aria-hidden
            />
          </div>
        </Reveal>

        <RevealGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sustainabilityPillars.map((pillar) => {
            const isLeaf = pillar.accent === "leaf";
            return (
              <RevealItem key={pillar.title} className="h-full">
                <article className="flex h-full flex-col rounded-2xl bg-sand/45 p-4 shadow-soft">
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center gap-3">
                      <span
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${
                          isLeaf
                            ? "bg-leaf-soft text-leaf"
                            : "bg-ember-soft text-ember"
                        }`}
                      >
                        <Icon
                          name={pillar.icon}
                          className="h-6 w-6"
                          strokeWidth={1.6}
                        />
                      </span>
                      <h3 className="text-base font-extrabold leading-snug text-leaf-dark">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-ink/80">
                      {pillar.text}
                    </p>
                  </div>

                  {/* Inset rounded photo matching design */}
                  <div className="mt-4">
                    <Media
                      src={pillar.img}
                      alt={pillar.alt}
                      className="aspect-16/10 w-full rounded-xl"
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    />
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
