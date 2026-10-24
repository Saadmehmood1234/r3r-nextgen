import { BackgroundImage } from "@/components/ui/BackgroundImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function OemCta() {
  return (
    <section className="text-white">
      <BackgroundImage
        src="oem-white-label/cta.png"
        mobileSrc="oem-white-label/cta.png"
        alt="Child playing with wooden stacking toys"
        overlay="dark"
        sizes="100vw"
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
    </section>
  );
}
