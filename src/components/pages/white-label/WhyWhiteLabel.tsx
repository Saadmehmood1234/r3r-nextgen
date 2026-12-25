import { Bar } from "@/components/ui/Bar";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { whyWhiteLabelPoints } from "@/lib/data/white-label-data";

export default function WhyWhiteLabel() {
  return (
    <section className="section-y bg-leaf-soft/55">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1fr_2.4fr]">
        <Reveal x={-20} y={0} className="min-w-0">
          <h2 className="text-2xl font-extrabold leading-tight text-leaf-dark md:text-3xl">
            Why Go <span className="text-ember">White Label</span> with R3R
            NextGen?
          </h2>
          <div className="mt-3">
            <Bar />
          </div>
        </Reveal>

        <RevealGroup className="grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-0 lg:divide-x lg:divide-leaf-dark/12">
          {whyWhiteLabelPoints.map((point) => {
            const isEmber = point.accent === "ember";
            return (
              <RevealItem
                key={point.title}
                className="flex flex-col items-center justify-center px-3 text-center"
              >
                <span className={isEmber ? "text-ember" : "text-leaf"}>
                  <Icon
                    name={point.icon}
                    className="size-8"
                    strokeWidth={1.6}
                  />
                </span>
                <p className="mt-2.5 text-xs font-extrabold leading-snug text-leaf-dark sm:text-[13px]">
                  {point.title}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
