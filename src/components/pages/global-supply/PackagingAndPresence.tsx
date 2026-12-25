import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function PackagingAndPresence() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page grid gap-8 lg:grid-cols-[1.05fr_1.15fr] lg:items-stretch lg:gap-10">
        {/* Left: Export-Ready Packaging with photo on left + floating cream card on right */}
        <Reveal x={-20} y={0} className="min-w-0">
          <div className="relative isolate flex h-full min-h-96 flex-col justify-end overflow-hidden rounded-2xl bg-sand shadow-soft sm:flex-row sm:items-center sm:justify-end sm:p-6">
            {/* Mobile top photo so cartons aren't hidden behind card */}
            <div className="relative aspect-16/10 w-full sm:hidden">
              <Image
                src="/images/global-supply/export-packaging.jpg"
                alt="R3R NextGen export cartons packed with wooden toys"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>

            {/* Desktop/tablet full-bleed background photo anchored left */}
            <Image
              src="/images/global-supply/export-packaging.jpg"
              alt="R3R NextGen export cartons packed with wooden toys"
              fill
              sizes="(max-width: 1023px) 100vw, 48vw"
              className="-z-10 hidden object-cover object-left sm:block"
            />

            <div className="relative z-10 w-full bg-cream/95 p-6 sm:max-w-[19.5rem] sm:rounded-2xl sm:shadow-soft sm:backdrop-blur-sm">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ember">
                Packed for a Brighter Tomorrow
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold leading-tight text-leaf-dark md:text-3xl">
                Export-Ready <span className="text-leaf">Packaging</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">
                Our packaging is designed to ensure safe transit, product
                protection and compliance with international shipping standards.
                We also support customized and private-label packaging.
              </p>
              <div className="mt-5">
                <Button href="/contact" variant="leaf">
                  Our Packaging Solutions
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Global Presence + Seamless Dotted World Map */}
        <Reveal
          x={20}
          y={0}
          delay={0.1}
          className="flex min-w-0 flex-col justify-between gap-5"
        >
          <SectionHeading
            eyebrow="Global Presence"
            eyebrowColor="text-leaf"
            title={
              <>
                From India to Markets{" "}
                <span className="text-ember">Around the World</span>
              </>
            }
            titleColor="text-leaf-dark"
            text="We supply wooden toys and children's furniture to key markets across North America, Europe, Asia, Australia and more, working with importers, retailers, distributors and global brands."
          />

          <Media
            src="global-supply/world-map.jpg"
            alt="Global supply routes from India to North America, South America, Europe, Middle East, Africa, Asia and Australia"
            className="aspect-16/9 rounded-2xl bg-cream"
            imageClassName="object-contain"
            sizes="(max-width: 1023px) 100vw, 52vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
