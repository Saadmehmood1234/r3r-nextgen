import { Fragment } from "react";
import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandingFlow, brandingPoints } from "@/lib/data/oem-white-label-data";

export default function CustomisationBranding() {
  return (
    <section className="section-y bg-leaf-soft">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="Your Identity"
            eyebrowColor="text-leaf"
            title={
              <>
                Customisation <span className="text-leaf">&amp; Branding</span>
              </>
            }
            text="From product specifications to packaging, we help businesses create products that are ready to carry their own brand identity."
            textColor="text-ink/80"
          />
          <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {brandingPoints.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2.5 text-sm text-ink/90"
              >
                <Icon name="check" className="h-4 w-4 shrink-0 text-leaf" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <Reveal y={24} delay={0.1}>
          <div className="rounded-2xl p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-stretch sm:gap-0">
              {brandingFlow.map((s, i) => (
                <Fragment key={s.label}>
                  <figure className="flex-1 text-center">
                    <figcaption className="py-2 text-xs bg-white rounded-t-lg font-extrabold text-leaf-dark">
                      {s.label}
                    </figcaption>
                    <Media
                      src={s.img}
                      alt={s.label}
                      className="aspect-square rounded-b-lg"
                      sizes="(max-width: 639px) 50vw, 15vw"
                    />
                  </figure>
                  {i < brandingFlow.length - 1 && (
                    <span
                      aria-hidden
                      className="hidden items-center self-center px-1 sm:flex"
                    >
                      <Icon name="arrow" className="h-4 w-4 text-leaf-dark" />
                    </span>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
