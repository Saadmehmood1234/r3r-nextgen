import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { sustainabilityHeroFeatures } from "@/lib/data/quality-sustainability-data";

export default function SustainabilityHero() {
  return (
    <section className="bg-cream">
      {/* Main Hero Banner bounded to max-w-[90rem] so ultra-wide monitors never crop the child */}
      <div className="overflow-hidden bg-cream">
        <div className="relative isolate mx-auto max-w-[90rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden md:block md:w-[66%] lg:w-[62%] xl:w-[60%]"
          >
            <Image
              src="/images/quality-sustainability/hero.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 767px) 0px, (max-width: 1440px) 62vw, 870px"
              className="object-cover object-[68%_center]"
            />
            <div className="absolute inset-0 bg-linear-to-r from-cream via-cream/65 via-22% to-transparent" />
            <div className="absolute inset-y-0 right-0 hidden w-16 bg-linear-to-l from-cream to-transparent 2xl:block" />
          </div>

          <div className="container-page relative z-10 flex flex-col justify-center py-10 md:min-h-116 md:py-14 lg:min-h-132">
            <div className="max-w-lg md:max-w-[48%] lg:max-w-xl">
              <Reveal y={16}>
                <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-ember sm:text-sm">
                  <span>Sustainability at R3R NextGen</span>
                  <span
                    aria-hidden
                    className="hidden h-0.5 w-14 rounded-full bg-leaf sm:inline-block"
                  />
                </p>
              </Reveal>

              <Reveal y={22} delay={0.05}>
                <h1 className="mt-3 text-3xl font-extrabold leading-[1.12] text-leaf-dark sm:text-4xl md:text-5xl lg:text-[3.25rem]">
                  A Better Way to Make.
                  <span className="mt-1 block text-leaf">
                    A Better World{" "}
                    <span className="text-ember">to Grow Into.</span>
                  </span>
                </h1>
              </Reveal>

              <Reveal y={18} delay={0.14}>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/90 md:text-base">
                  At R3R NextGen, we believe childhood deserves thoughtful
                  products and a future worth protecting. We bring together
                  responsible material choices, considered design and
                  quality-driven manufacturing to create wooden toys and
                  children&apos;s furniture with lasting value.
                </p>
              </Reveal>

              <Reveal y={14} delay={0.22}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="#our-approach" variant="primary">
                    Discover Our Commitment
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Circular Script Badge on Right (lg+) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 right-6 hidden lg:flex xl:right-10"
            >
              <div className="flex size-36 flex-col items-center justify-center rounded-full border-2 border-white/80 bg-leaf-dark/90 p-4 text-center text-white shadow-lg backdrop-blur-sm xl:size-40">
                <Icon name="leaf" className="mb-1 h-5 w-5 text-ember-soft" />
                <span
                  className="text-xl font-bold leading-tight text-white xl:text-2xl"
                  style={{ fontFamily: "var(--font-script)" }}
                >
                  Responsible Making for Happier Childhoods
                </span>
              </div>
            </div>
          </div>

          {/* Mobile uncropped hero photo below text */}
          <div className="relative aspect-16/10 w-full md:hidden">
            <Image
              src="/images/quality-sustainability/hero.jpg"
              alt="Child smiling and building a wooden house with natural wooden blocks"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[70%_center]"
            />
          </div>
        </div>
      </div>

      {/* Rounded 4-Item Feature Strip with Dividers */}
      <div className="container-page py-6 md:py-8">
        <RevealGroup className="grid grid-cols-1 divide-y divide-leaf-dark/10 rounded-2xl border border-leaf-dark/10 bg-sand/60 px-2 py-2 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {sustainabilityHeroFeatures.map((feature, index) => {
            const isLeaf = index % 2 === 0;
            return (
              <RevealItem key={feature.title}>
                <div className="flex items-center justify-start gap-3.5 px-4 py-3.5 sm:justify-center">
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
                  <p className="text-sm font-extrabold leading-snug text-leaf-dark">
                    {feature.title}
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
