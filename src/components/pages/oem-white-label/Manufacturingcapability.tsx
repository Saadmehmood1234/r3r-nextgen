import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilities } from "@/lib/data/oem-white-label-data";

export default function ManufacturingCapability() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-20 overflow-hidden bg-sand/40"
    >
      <div className="relative isolate mx-auto max-w-360 section-y">
        {/* Right-side factory visual bounded to max-w-[90rem] so it stays aligned on ultra-wide monitors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[32%] lg:block"
        >
          <Image
            src="/images/oem-white-label/factory.png"
            alt=""
            fill
            sizes="(max-width: 1440px) 32vw, 460px"
            className="object-cover object-left"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#fbf7ef] via-[#fbf7ef]/35 via-18% to-transparent" />
          <div className="absolute inset-y-0 right-0 hidden w-14 bg-linear-to-l from-[#fbf7ef] to-transparent 2xl:block" />
        </div>

        <div className="container-page">
          <Reveal y={16}>
            <SectionHeading
              eyebrow="Infrastructure"
              title={
                <>
                  Manufacturing <span className="text-ember">Capability</span>
                </>
              }
              text="Reliable manufacturing infrastructure to support global delivery."
            />
          </Reveal>

          <RevealGroup className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:max-w-[68%] lg:grid-cols-3 xl:grid-cols-6">
            {capabilities.map((c, idx) => (
              <RevealItem key={c.title} className="h-full">
                <div className="rounded-2xl bg-white/50 shadow-sm flex h-full flex-col items-center justify-center gap-3 border border-leaf-dark/5 p-4 text-center">
                  <span className={idx % 2 === 0 ? "text-ember" : "text-leaf"}>
                    <Icon name={c.icon} className="h-8 w-8" strokeWidth={1.4} />
                  </span>
                  <h3 className="text-sm font-extrabold leading-tight text-leaf-dark">
                    {c.title}
                  </h3>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <div className="relative mt-8 block aspect-4/3 overflow-hidden sm:aspect-video lg:hidden">
          <Image
            src="/images/oem-white-label/factory-mobile.png"
            alt="R3R NextGen woodworking manufacturing facility"
            fill
            sizes="100vw"
            className="object-cover object-left"
          />
        </div>
      </div>
    </section>
  );
}
