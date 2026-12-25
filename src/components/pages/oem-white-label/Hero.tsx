import { BackgroundImage } from "@/components/ui/BackgroundImage";
import { Button } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { heroFeatures } from "@/lib/data/oem-white-label-data";

export default function OemHero() {
  return (
    <section className="overflow-hidden bg-[#f5efe6]">
      <div className="relative mx-auto max-w-[90rem]">
        <BackgroundImage
          src="oem-white-label/hero1.png"
          mobileSrc="oem-white-label/mobile-hero.png"
          alt="Wooden toys and children's furniture beside a branded packaging box"
          overlay="light"
          mobileOverlay="light"
          priority
          sizes="(max-width: 767px) 0px, (max-width: 1440px) 100vw, 1440px"
          className="min-h-136 lg:min-h-144"
        >
      <div className="container-page">
        <div className="max-w-xl">
          <Reveal y={16}>
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-leaf-dark">
              OEM &amp; White Label
              <span aria-hidden className="hidden h-px w-16 bg-leaf sm:block" />
            </p>
          </Reveal>

          <Reveal y={20} delay={0.08}>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              <span className="block text-leaf-dark">Your Brand.</span>
              <span className="block text-leaf">Our Manufacturing Expertise.</span>
            </h1>
          </Reveal>

          <Reveal y={16} delay={0.16}>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-black md:text-base">
              Build and scale your wooden toy and children&apos;s furniture
              business with R3R NextGen&apos;s OEM and White Label manufacturing
              solutions.
            </p>
          </Reveal>
{/* 
          <RevealGroup className="mt-6 flex flex-wrap gap-y-4 sm:flex-nowrap">
            {heroFeatures.map((f) => (
              <RevealItem
                key={f.label}
                className="flex w-1/2 flex-col items-center gap-2 text-center sm:w-auto sm:flex-1 sm:border-l sm:border-leaf-dark/10 sm:px-3 sm:first:border-l-0 sm:first:pl-0"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-leaf-soft text-leaf-dark">
                  <Icon name={f.icon} className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="text-xs font-medium leading-tight text-ink/85">
                  {f.label}
                </span>
              </RevealItem>
            ))}
          </RevealGroup> */}

          <Reveal y={16} delay={0.24}>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="#inquiry" variant="leaf">
                Start a Partnership
              </Button>
              <Button href="#capabilities" variant="leaf-outline">
                View Our Capabilities
              </Button>
            </div>
          </Reveal>
        </div>
        </div>
      </BackgroundImage>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-linear-to-r from-[#f5efe6] to-transparent 2xl:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-linear-to-l from-[#f5efe6] to-transparent 2xl:block"
      />
      </div>
    </section>
  );
}