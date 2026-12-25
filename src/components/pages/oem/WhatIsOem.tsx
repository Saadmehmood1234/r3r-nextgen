import { Bar } from "@/components/ui/Bar";
import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { oemIdealFor } from "@/lib/data/oem-data";

export default function WhatIsOem() {
  return (
    <section className="section-y bg-[#fdfbf7]">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1.05fr_1.35fr] lg:gap-10">
        {/* Left: Heading + orange underline + paragraph */}
        <Reveal x={-20} y={0} className="min-w-0">
          <h2 className="text-3xl font-extrabold leading-tight text-leaf-dark md:text-4xl">
            What is <span className="text-ember">OEM</span>{" "}
            <span className="block">Manufacturing?</span>
          </h2>
          <div className="mt-3">
            <Bar />
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/85 md:text-base">
            OEM (Original Equipment Manufacturing) is a custom manufacturing
            solution where we develop and manufacture products as per your
            design, specifications and brand requirements.
          </p>
        </Reveal>

        {/* Right pair: Equal-height sketch visual + Ideal For card */}
        <div className="grid items-stretch gap-5 sm:grid-cols-[0.82fr_1fr]">
          <Reveal y={20} delay={0.08} className="h-full min-w-0">
            <Media
              src="oem/sketch.jpg"
              alt="Designer sketching a custom wooden toy car"
              className="aspect-6/5 h-full min-h-60 rounded-2xl sm:aspect-auto"
              imageClassName="object-cover object-center"
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 24vw"
            />
          </Reveal>

          <Reveal x={20} y={0} delay={0.12} className="h-full min-w-0">
            <div className="flex h-full flex-col justify-center rounded-2xl bg-[#faf5ec] px-7 py-6">
              <h3 className="text-xl font-extrabold text-leaf-dark">
                Ideal For
              </h3>
              <RevealGroup className="mt-4 space-y-4">
                {oemIdealFor.map((item) => {
                  const isEmber = item.accent === "ember";
                  return (
                    <RevealItem
                      key={item.title}
                      className="flex items-center gap-4"
                    >
                      <span
                        className={`shrink-0 ${
                          isEmber ? "text-ember" : "text-leaf"
                        }`}
                      >
                        <Icon
                          name={item.icon}
                          className="size-7"
                          strokeWidth={1.6}
                        />
                      </span>
                      <span className="text-sm font-bold text-ink sm:text-[15px]">
                        {item.title}
                      </span>
                    </RevealItem>
                  );
                })}
              </RevealGroup>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
