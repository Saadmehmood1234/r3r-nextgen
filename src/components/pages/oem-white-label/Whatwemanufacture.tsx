import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/lib/data/oem-white-label-data";

export default function WhatWeManufacture() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal y={16} className="min-w-0 flex-1">
            <SectionHeading
              eyebrow="Product Range"
              eyebrowColor="text-leaf"
              title={
                <>
                  What We Can <span className="text-leaf">Manufacture</span>
                </>
              }
              text="A wide range of wooden toys and children's furniture for global markets."
            />
          </Reveal>
          <Reveal y={16} delay={0.15} className="shrink-0">
            <Button href="/products" variant="leaf">
              Explore Product Categories
            </Button>
          </Reveal>
        </div>

        <RevealGroup className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9">
          {categories.map((c) => (
            <RevealItem key={c.title} className="h-full">
              <div className="rounded-2xl flex h-full flex-col overflow-hidden">
                <Media
                  src={c.img}
                  alt={c.title}
                  className="aspect-square w-full shrink-0"
                  sizes="(max-width: 639px) 50vw, (max-width: 1279px) 20vw, 11vw"
                />
                <h3 className="grid flex-1 place-items-center px-2 py-3 text-center text-xs font-extrabold leading-tight text-leaf-dark">
                  {c.title}
                </h3>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}