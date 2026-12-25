import { BackgroundImage } from "@/components/ui/BackgroundImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function OemCta() {
  return (
    <section className="overflow-hidden bg-leaf-dark text-white">
      <div className="relative mx-auto max-w-[90rem]">
        <BackgroundImage
          as="div"
          src="oem-white-label/cta.png"
          mobileSrc="oem-white-label/cta.png"
          alt="Child playing with wooden stacking toys"
          overlay="dark"
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="min-h-72"
        >
          <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Reveal y={20}>
                <h2 className="text-3xl font-extrabold md:text-4xl">
                  Looking for a Reliable OEM &amp; White Label Manufacturing
                  Partner?
                </h2>
              </Reveal>
              <Reveal y={16} delay={0.1}>
                <p className="mt-3 max-w-xl text-sm text-white/85 md:text-base">
                  R3R NextGen can help turn your product ideas, specifications or
                  brand requirements into market-ready products.
                </p>
              </Reveal>
            </div>
            <Reveal y={16} delay={0.2} className="shrink-0">
              <Button href="#inquiry" variant="light">
                Start Your OEM Journey
              </Button>
            </Reveal>
          </div>
        </BackgroundImage>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-leaf-dark to-transparent 2xl:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-leaf-dark to-transparent 2xl:block"
        />
      </div>
    </section>
  );
}
