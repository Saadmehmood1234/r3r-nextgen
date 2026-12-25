import { Bar } from "@/components/ui/Bar";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { whyWhiteLabelPoints } from "@/lib/data/white-label-data";

export default function WhyWhiteLabel() {
  return (
    <section className="section-y bg-leaf-soft/60">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1fr_2.2fr]">
        <Reveal x={-20} y={0} className="min-w-0">
          <h2 className="text-2xl font-extrabold leading-tight text-leaf-dark md:text-3xl">
            Why Go <span className="text-ember">White Label</span> with R3R
            NextGen?
          </h2>
          <div className="mt-3">
            <Bar />
          </div>
        </Reveal>

        <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {whyWhiteLabelPoints.map((point) => {
            const isEmber = point.accent === "ember";
            return (
              <RevealItem key={point.title} className="h-full">
                <div className="card flex h-full flex-col items-center justify-center p-4 text-center">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full ${
                      isEmber
                        ? "bg-ember-soft text-ember"
                        : "bg-leaf-soft text-leaf"
                    }`}
                  >
                    <Icon name={point.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-2.5 text-xs font-extrabold leading-snug text-leaf-dark">
                    {point.title}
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
