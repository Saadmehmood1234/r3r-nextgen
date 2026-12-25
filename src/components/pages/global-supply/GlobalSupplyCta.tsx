import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { globalCtaHighlights } from "@/lib/data/global-supply-data";

export default function GlobalSupplyCta() {
  return (
    <section className="overflow-hidden bg-[#061a13] text-white">
      <div className="relative isolate mx-auto max-w-[90rem]">
        {/* Photorealistic dark pine forest + glowing Earth globe bounded to max-w-[90rem] */}
        <Image
          src="/images/global-supply/global-cta-bg.jpg"
          alt="Glowing Earth globe with golden trade routes over a dark green forest"
          fill
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="-z-20 object-cover object-[80%_center] md:object-right"
        />

        {/* Subtle side veils for crisp text contrast and seamless ultra-wide edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#061a13]/85 via-[#061a13]/45 to-transparent md:from-[#061a13]/55 md:via-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-20 bg-linear-to-r from-[#061a13] to-transparent 2xl:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-20 bg-linear-to-l from-[#061a13] to-transparent 2xl:block"
        />

        <div className="container-page relative z-10 py-10 md:py-12 lg:py-14">
          <div className="max-w-2xl">
            <Reveal y={16}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-ember-soft sm:text-[13px]">
                Building Global Partnerships
              </p>
            </Reveal>
            <Reveal y={20} delay={0.05}>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Let&apos;s Take Your Brand{" "}
                <span className="text-ember-soft">to the World</span>
              </h2>
            </Reveal>
            <Reveal y={16} delay={0.1}>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base md:text-[1.0625rem]">
                Partner with R3R NextGen for reliable, high-quality and
                sustainable wooden toys and children&apos;s furniture —
                delivered globally.
              </p>
            </Reveal>
          </div>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
            <Reveal y={14} delay={0.14} className="shrink-0">
              <Button
                href="/contact"
                variant="light"
                className="px-7! py-3.5! text-sm! font-bold!"
              >
                Discuss Your Supply Requirements
              </Button>
            </Reveal>

            <RevealGroup className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:flex lg:flex-wrap lg:items-center lg:gap-x-8 lg:gap-y-4">
              {globalCtaHighlights.map((item, idx) => (
                <RevealItem
                  key={item.title}
                  className="flex items-center gap-3"
                >
                  <span
                    className={`shrink-0 ${
                      idx % 2 === 0 ? "text-white" : "text-ember-soft"
                    }`}
                  >
                    <Icon
                      name={item.icon}
                      className="size-9 sm:size-10"
                      strokeWidth={1.7}
                    />
                  </span>
                  <span className="max-w-36 text-sm font-semibold leading-snug text-white sm:text-[15px]">
                    {item.title}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
