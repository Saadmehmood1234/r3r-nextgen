import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certs } from "@/lib/data/about-data";
import { idealFor, qualityCards } from "@/lib/data/oem-white-label-data";

export default function PrivateLabelQuality() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page grid gap-8 lg:grid-cols-2 lg:gap-10">
        {/* Private label */}
        <Reveal y={24}>
          <div className="relative isolate h-full overflow-hidden rounded-2xl bg-sand/60 p-6 md:p-8">
            <Image
              src="/images/oem-white-label/private-label.png"
              alt="Branded cartons and a wooden toy vehicle"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="-z-20 object-cover object-right"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-r from-cream via-cream/90 to-cream/20 max-sm:to-cream/75"
            />
            <SectionHeading
              eyebrow="Ready-to-Market"
              title={
                <>
                  Private Label <span className="text-ember">Solutions</span>
                </>
              }
              text={
                <>
                  <strong className="text-black">
                    Launch Your Own Product Line.
                  </strong>{" "}
                  <span className="text-ink">
                    Choose from R3R NextGen&apos;s existing product range and
                    bring selected products to market under your own brand.
                  </span>
                </>
              }
            />
            <div className="mt-6 max-w-lg rounded-xl md:bg-sand/40 p-5 md:backdrop-blur-sm">
              <p className="text-sm font-extrabold text-leaf-dark">
                Ideal for:
              </p>

              <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {idealFor.map((i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2.5 text-sm text-ink/90"
                  >
                    <Icon name="check" className="h-4 w-4 shrink-0 text-leaf" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Quality */}
        <div>
          <Reveal y={16}>
            <SectionHeading
              eyebrow="Trust & Safety"
              eyebrowColor="text-leaf"
              title={
                <>
                  Quality, Safety{" "}
                  <span className="text-leaf">&amp; Compliance</span>
                </>
              }
              text="Safety, quality and responsible manufacturing for global markets."
            />
          </Reveal>

          <RevealGroup className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {qualityCards.map((q) => (
              <RevealItem key={q.title} className="h-full">
                <div className="card h-full border border-leaf-dark/5 p-4 text-center">
                  <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-ember-soft text-ember">
                    <Icon name={q.icon} className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-2 text-sm font-extrabold leading-tight text-leaf-dark">
                    {q.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {q.text}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal y={16} delay={0.1} className="mt-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-leaf-dark">
              Certifications / Standards
            </p>
            <ul className="mt-3 grid grid-cols-3 gap-4 sm:grid-cols-5">
              {certs.map((c) => (
                <li
                  key={c.name}
                  className="flex flex-col items-center text-center"
                >
                  <Image
                    src={`/images/about/certifications/${c.src}`}
                    alt={`${c.name} certification logo`}
                    width={72}
                    height={56}
                    className="h-14 w-auto object-contain"
                  />
                  <span className="mt-2 text-[10px] leading-tight text-muted">
                    {c.name}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
