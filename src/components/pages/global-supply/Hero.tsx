import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { globalHeroFeatures } from "@/lib/data/global-supply-data";

export default function GlobalSupplyHero() {
  return (
    <section className="bg-cream">
      {/* Main Hero Banner bounded to max-w-[90rem] so ultra-wide screens never crop plane/ship/boxes */}
      <div className="overflow-hidden bg-cream">
        <div className="relative isolate mx-auto max-w-[90rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden md:block md:w-[72%] lg:w-[70%] xl:w-[66%]"
          >
            <Image
              src="/images/global-supply/hero.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 767px) 0px, (max-width: 1440px) 70vw, 960px"
              className="object-cover object-[center_42%]"
            />
            <div className="absolute inset-0 bg-linear-to-r from-cream via-cream/55 via-22% to-transparent" />
            <div className="absolute inset-y-0 right-0 hidden w-16 bg-linear-to-l from-cream to-transparent 2xl:block" />
          </div>

          <div className="container-page relative z-10 flex flex-col justify-center py-10 md:min-h-116 md:py-14 lg:min-h-132 xl:min-h-140">
            <div className="max-w-lg lg:max-w-xl">
              <Reveal y={16}>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-ember sm:text-sm">
                  From Our Factory to the World
                </p>
              </Reveal>

              <Reveal y={22} delay={0.05}>
                <h1 className="mt-2 text-4xl font-extrabold leading-[1.08] text-leaf-dark sm:text-5xl lg:text-6xl">
                  Global Supply
                </h1>
                <p className="mt-2 font-display text-2xl font-semibold leading-snug text-leaf sm:text-3xl lg:text-[2.15rem]">
                  Quality Products.{" "}
                  <span className="block text-ember">Global Possibilities.</span>
                </p>
              </Reveal>

              <Reveal y={18} delay={0.14}>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/90 md:text-base">
                  We deliver safe, sustainable and high-quality wooden toys and
                  children&apos;s furniture to brands, retailers and partners
                  across the world with a reliable and efficient global supply
                  network.
                </p>
              </Reveal>

              <Reveal y={14} delay={0.22}>
                <div className="mt-7">
                  <Button href="/contact" variant="primary">
                    Partner With Us
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Mobile uncropped 16:9 hero photo below text */}
          <div className="relative aspect-16/9 w-full md:hidden">
            <Image
              src="/images/global-supply/hero.jpg"
              alt="International port with container ship, cargo plane and R3R NextGen export boxes"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* 5-Item Feature Strip */}
      <div className="border-y border-sand bg-white/70">
        <RevealGroup className="container-page grid grid-cols-1 gap-4 py-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {globalHeroFeatures.map((feature, index) => {
            const isLeaf = index % 2 === 0;
            return (
              <RevealItem key={feature.title}>
                <div className="flex items-start gap-3">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full border ${
                      isLeaf
                        ? "border-leaf/25 bg-leaf-soft text-leaf"
                        : "border-ember/25 bg-ember-soft text-ember"
                    }`}
                  >
                    <Icon
                      name={feature.icon}
                      className="size-5"
                      strokeWidth={1.7}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold leading-snug text-leaf-dark">
                      {feature.title}
                    </p>
                    {feature.text && (
                      <p className="mt-0.5 text-xs leading-snug text-muted">
                        {feature.text}
                      </p>
                    )}
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
