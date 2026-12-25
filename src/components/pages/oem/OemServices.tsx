import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { oemServicesLeft, oemServicesRight } from "@/lib/data/oem-data";

export default function OemServices() {
  return (
    <section className="section-y bg-[#fdfbf7]">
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

          <div className="mt-5 grid gap-y-3 sm:grid-cols-2 sm:divide-x sm:divide-leaf-dark/12">
            <ul className="space-y-3 sm:pr-6">
              {oemServicesLeft.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-2.5 text-sm font-medium text-ink/90 sm:text-[15px]"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-leaf text-white">
                    <Icon name="check" className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <ul className="space-y-3 sm:pl-6">
              {oemServicesRight.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-2.5 text-sm font-medium text-ink/90 sm:text-[15px]"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ember text-white">
                    <Icon name="check" className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal x={24} y={0} delay={0.1} className="min-w-0">
          <Media
            src="oem/services-toys.jpg"
            alt="Custom wooden rainbow, house, blocks and toy car"
            className="aspect-2/1 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 45vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
