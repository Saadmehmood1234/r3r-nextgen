import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";

export default function SustainabilityCta() {
  return (
    <section className="overflow-hidden bg-leaf-dark text-white">
      <div className="relative isolate mx-auto max-w-[90rem]">
        {/* Wooden Elephant anchored on the LEFT bounded to max-w-[90rem] */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[34%] lg:block xl:w-[32%]"
        >
          <Image
            src="/images/quality-sustainability/wooden-elephant-cta.jpg"
            alt=""
            fill
            sizes="(max-width: 1440px) 34vw, 470px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-leaf-dark/35 via-65% to-leaf-dark" />
          <div className="absolute inset-y-0 left-0 hidden w-12 bg-linear-to-r from-leaf-dark to-transparent 2xl:block" />
        </div>

        <div className="container-page py-10 md:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[0.42fr_1fr]">
            {/* Mobile & Tablet elephant visual (<lg) */}
            <Reveal y={16} className="lg:hidden">
              <Media
                src="quality-sustainability/wooden-elephant-cta.jpg"
                alt="Handcrafted wooden elephant toy on wheels"
                className="mx-auto aspect-16/9 max-w-md rounded-2xl"
                sizes="(max-width: 1023px) 100vw, 0px"
              />
            </Reveal>

            {/* Spacer column on lg+ */}
            <div className="hidden lg:block" aria-hidden="true" />

            <div className="min-w-0">
              <div className="grid items-center gap-5 md:grid-cols-[0.95fr_1.15fr] md:gap-8">
                <Reveal y={20}>
                  <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
                    Small Choices Today.{" "}
                    <span className="mt-1 block text-ember-soft">
                      A Better Tomorrow.
                    </span>
                  </h2>
                </Reveal>

                <Reveal
                  y={16}
                  delay={0.08}
                  className="md:border-l md:border-white/25 md:pl-7"
                >
                  <p className="text-sm leading-relaxed text-white/90 md:text-base">
                    Every thoughtful design decision, every carefully selected
                    material and every improvement in production contributes to
                    a more responsible way of making products. At R3R NextGen,
                    we are committed to making that progress part of everything
                    we create.
                  </p>
                </Reveal>
              </div>

              <Reveal y={14} delay={0.14}>
                <div className="mt-7 flex flex-wrap items-center justify-start gap-3 md:justify-center">
                  <Button href="/products" variant="primary">
                    Explore Our Products
                  </Button>
                  <Button href="/contact" variant="on-dark-outline">
                    Partner With R3R NextGen
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
