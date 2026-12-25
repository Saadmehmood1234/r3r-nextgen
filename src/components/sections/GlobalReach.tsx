import Image from "next/image";

import { BackgroundImage } from "../ui/BackgroundImage";
import { SectionHeading } from "../ui/SectionHeading";
import { Media } from "../ui/Media";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";

import { markets } from "@/lib/site";

export function GlobalReach() {
  return (
    <section
      id="global-supply"
      className="section-y scroll-mt-24 overflow-hidden bg-[#faf6ef] pb-0 lg:py-0"
    >
      <div className="relative mx-auto hidden max-w-[90rem] lg:block">
        <BackgroundImage
          src="global2.png"
          alt="Globe with cargo trucks and shipping containers"
          overlay="none"
          className="min-h-90 lg:min-h-90 2xl:min-h-112"
        >
        <div className="container-page w-full">
          <div className="max-w-xl">
            <Reveal y={24}>
              <SectionHeading
                eyebrow="Across Markets"
                title={
                  <>
                    From India to <span className="text-ember">the World</span>
                  </>
                }
                text="Serving domestic markets and international buyers with scalable and export-ready manufacturing."
              />
            </Reveal>

            <RevealGroup className="mt-6 flex flex-wrap gap-6">
              {markets.map((market) => (
                <RevealItem key={market.title}>
                  <div className="flex w-full max-w-28 flex-col items-center gap-2 text-sm font-semibold">
                    <span className="relative grid size-18 shrink-0 place-items-center rounded-full">
                      <Image
                        src={market.image}
                        alt=""
                        width={48}
                        height={48}
                        sizes="48px"
                        className="size-12 object-contain"
                      />
                    </span>

                    <span className="w-full text-center text-xs font-extrabold leading-snug">
                      {market.title}
                    </span>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
            </div>
          </div>
        </BackgroundImage>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-linear-to-r from-[#faf6ef] to-transparent 2xl:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-linear-to-l from-[#faf6ef] to-transparent 2xl:block"
        />
      </div>
      <div className="container-page w-full lg:hidden">
        <div className="w-full max-w-xl">
          <Reveal y={24}>
            <SectionHeading
              eyebrow="Across Markets"
              title="From India to the World"
              text="Serving domestic markets and international buyers with scalable and export-ready manufacturing."
            />
          </Reveal>

          <RevealGroup className="mt-6 flex flex-wrap gap-6">
            {markets.map((market) => (
              <RevealItem key={market.title}>
                <div className="flex w-full max-w-24 flex-col items-center gap-2 text-sm font-semibold sm:max-w-28">
                  <span className="relative grid size-18 shrink-0 place-items-center rounded-full">
                    <Image
                      src={market.image}
                      alt=""
                      width={48}
                      height={48}
                      sizes="48px"
                      className="size-12 object-contain"
                    />
                  </span>

                  <span className="w-full text-center text-xs font-extrabold leading-snug">
                    {market.title}
                  </span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
      <Reveal y={20} className="mt-8 lg:hidden">
        <Media
          src="home/global-mobile1.png"
          alt="Child building with wooden toy trains"
          sizes="(max-width: 639px) 100vw, 576px"
          className="aspect-2/1 w-full rounded-2xl"
        />
      </Reveal>
    </section>
  );
}
