import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function ProductsHero() {
  return (
    <section className="overflow-hidden bg-[#faf5ed]">
      <div className="relative isolate mx-auto max-w-[90rem]">
        {/* Desktop & tablet right-anchored hero visual bounded to max-w-[90rem] */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden md:block md:w-[58%] lg:w-[57%] xl:w-[56%]"
        >
          <Image
            src="/images/products/hero.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 0px, (max-width: 1440px) 58vw, 820px"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#faf5ed] via-[#faf5ed]/45 via-18% to-transparent" />
          <div className="absolute inset-y-0 right-0 hidden w-16 bg-linear-to-l from-[#faf5ed] to-transparent 2xl:block" />
        </div>

        <div className="container-page relative z-10 flex flex-col justify-center py-10 md:min-h-112 md:py-14 lg:min-h-128">
          <div className="max-w-lg md:max-w-[46%] lg:max-w-xl">
            <Reveal y={16}>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ember sm:text-sm">
                Natural Play. Brighter Tomorrows.
              </p>
            </Reveal>

            <Reveal y={22} delay={0.05}>
              <h1 className="mt-2 text-3xl font-extrabold leading-[1.12] text-leaf-dark sm:text-4xl lg:text-5xl">
                Thoughtfully Crafted
                <span className="mt-1 block text-leaf">
                  Wooden Toys &amp;{" "}
                  <span className="text-ember">Children&apos;s Furniture</span>
                </span>
              </h1>
            </Reveal>

            <Reveal y={18} delay={0.14}>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/90 md:text-base">
                At R3R NEXTGEN, we design and manufacture thoughtfully crafted
                wooden toys and children&apos;s furniture that encourage
                creativity, inspire learning and support childhood development.
                Our products combine purposeful design, quality craftsmanship
                and a commitment to safe, sustainable play.
              </p>
            </Reveal>

            <Reveal y={14} delay={0.22}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="#product-range" variant="primary">
                  Explore Our Products
                </Button>
                <Button href="/contact" variant="leaf-outline" arrow={false}>
                  Request a Quote
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Mobile uncropped hero photo below text */}
        <div className="relative aspect-16/10 w-full md:hidden">
          <Image
            src="/images/products/hero.jpg"
            alt="Child smiling and playing with colorful wooden stacking rings, toy car and wooden house"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
