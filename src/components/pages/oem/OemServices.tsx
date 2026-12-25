import { CheckList } from "@/components/ui/CheckList";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { oemServicesLeft, oemServicesRight } from "@/lib/data/oem-data";

export default function OemServices() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <Reveal x={-20} y={0} className="min-w-0">
          <SectionHeading
            title={
              <>
                OEM <span className="text-leaf">Services</span>{" "}
                <span className="text-ember">We Offer</span>
              </>
            }
            titleColor="text-leaf-dark"
          />
          <div className="mt-2 grid gap-x-8 sm:grid-cols-2">
            <CheckList items={oemServicesLeft} iconColor="text-leaf" />
            <CheckList items={oemServicesRight} iconColor="text-ember" />
          </div>
        </Reveal>

        <Reveal x={24} y={0} delay={0.1} className="min-w-0">
          <Media
            src="oem/services-toys.png"
            alt="Custom wooden rainbow, house, blocks and toy car"
            className="aspect-16/10 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 45vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
