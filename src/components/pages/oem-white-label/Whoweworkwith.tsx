import Image from "next/image";
import { Button } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { audiences } from "@/lib/data/oem-white-label-data";

export default function WhoWeWorkWith() {
  return (
    <section className="overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-360 lg:grid-cols-[1.3fr_1fr]">
        <div className="section-y px-5 sm:px-8 lg:pr-10">
          <Reveal y={16}>
            <SectionHeading
              eyebrow="Our Partners"
              title={
                <>
                  Who We <span className="text-ember">Work With</span>
                </>
              }
              text="Supporting a wide range of businesses across global markets."
            />
          </Reveal>

          <RevealGroup className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {audiences.map((a, i) => (
              <RevealItem
                key={a.title}
                className={`h-full ${i === audiences.length - 1 ? "max-sm:col-span-2" : ""}`}
              >
                <div className="rounded-2xl shadow-sm bg-white/50 h-full border border-leaf-dark/5 p-4 text-center">
                  <span className={i % 2 === 0 ? "text-ember" : "text-leaf"}>
                    <Icon
                      name={a.icon}
                      className="mx-auto h-8 w-8"
                      strokeWidth={1.4}
                    />
                  </span>
                  <h3 className="mt-2 text-sm font-extrabold leading-tight text-leaf-dark">
                    {a.title}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-muted">
                    {a.text}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <div className="relative isolate flex min-h-96 items-center overflow-hidden">
          <Image
            src="/images/oem-white-label/global-supply.png"
            alt="Container ship at a port at sunset"
            fill
            sizes="(max-width: 1023px) 100vw, (max-width: 1440px) 44vw, 630px"
            className="-z-20 object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-cream via-cream/85 via-45% to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-12 bg-linear-to-l from-cream to-transparent 2xl:block"
          />

          <div className="px-5 py-10 sm:px-8 lg:pl-10 lg:pr-6">
            <Reveal y={20}>
              <h2 className="text-3xl font-extrabold leading-tight text-leaf-dark md:text-4xl">
                Manufactured in India.{" "}
                <span className="block text-leaf">
                  Built for Global Markets.
                </span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/90">
                R3R NextGen supports businesses looking for a reliable
                manufacturing partner for domestic and international markets,
                with coordinated production, quality control, packaging and
                supply capabilities.
              </p>
              <div className="mt-6">
                <Button href="/global-supply" variant="leaf">
                  Explore Global Supply
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
