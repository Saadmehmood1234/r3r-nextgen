import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilities } from "@/lib/data/oem-white-label-data";
import { Media } from "@/components/ui/Media";

export default function ManufacturingCapability() {
  return (
    <section
      id="capabilities"
      className="section-y relative isolate scroll-mt-20 overflow-hidden bg-sand/40"
    >
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 -z-10 hidden w-[30%] lg:block"
      >
        <Image
          src="/images/oem-white-label/factory.png"
          alt=""
          fill
          sizes="40vw"
          className="object-cover object-left"
        />
        {/* <div className="absolute inset-0 bg-linear-to-r from-sand via-sand/40 to-transparent" /> */}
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

        <RevealGroup className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:max-w-[70%] lg:grid-cols-3 xl:grid-cols-6">
          {capabilities.map((c) => (
            <RevealItem key={c.title} className="h-full">
              <div className="card flex h-full flex-col items-center gap-3 border border-leaf-dark/5 p-4 text-center">
                <span className="text-ember">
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
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-left"
        />
      </div>
    </section>
  );
}
