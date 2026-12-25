import { Bar } from "@/components/ui/Bar";
import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { idealForPartners } from "@/lib/data/white-label-data";

export default function WhatIsWhiteLabel() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr_1fr]">
        <Reveal x={-20} y={0} className="min-w-0">
          <h2 className="text-3xl font-extrabold leading-tight text-leaf-dark md:text-4xl">
            What is <span className="text-ember">White Label</span>{" "}
            Manufacturing?
          </h2>
          <div className="mt-3">
            <Bar />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink/85 md:text-base">
            White label manufacturing allows you to choose from our
            ready-to-manufacture product range, which we produce and supply
            with your brand name, logo and packaging.
          </p>
        </Reveal>

        <Reveal y={20} delay={0.08} className="min-w-0">
          <Media
            src="white-label/what-is-box.png"
            alt="Wooden toy car inside customized branded packaging"
            className="aspect-square rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 28vw"
          />
        </Reveal>

        <Reveal x={20} y={0} delay={0.12} className="min-w-0">
          <div className="card border border-leaf-dark/10 bg-sand/60 p-6">
            <h3 className="text-xl font-extrabold text-leaf-dark">Ideal For</h3>
            <RevealGroup className="mt-4 space-y-3.5">
              {idealForPartners.map((partner) => {
                const isEmber = partner.accent === "ember";
                return (
                  <RevealItem
                    key={partner.title}
                    className="flex items-center gap-3"
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                        isEmber
                          ? "bg-ember-soft text-ember"
                          : "bg-leaf-soft text-leaf"
                      }`}
                    >
                      <Icon name={partner.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-bold text-ink">
                      {partner.title}
                    </span>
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
