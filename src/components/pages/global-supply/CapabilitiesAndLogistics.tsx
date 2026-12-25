import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import {
  logisticsModes,
  supplyCapabilities,
} from "@/lib/data/global-supply-data";

export default function CapabilitiesAndLogistics() {
  return (
    <section className="section-y bg-sand/45">
      <div className="container-page grid gap-6 xl:grid-cols-2">
        {/* Left Panel: Supply Capabilities (Flush-left cartons blending into clean off-white + Copy + Filled-circle Checklist) */}
        <Reveal x={-20} y={0} className="min-w-0">
          <div className="relative isolate flex h-full flex-col overflow-hidden rounded-2xl bg-cream/95 sm:flex-row">
            {/* Flush-left stacked cartons & wooden toy truck on md+ with subtle right fade */}
            <div className="relative hidden w-[30%] shrink-0 overflow-hidden md:block">
              <Image
                src="/images/global-supply/supply-cartons.png"
                alt="Stacked cardboard cartons beside wooden toy vehicles"
                fill
                sizes="18vw"
                className="object-cover object-[80%_center]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-r from-transparent to-cream/95"
              />
            </div>

            {/* Mobile/small-tablet top image */}
            <Media
              src="global-supply/supply-cartons.png"
              alt="Stacked cardboard cartons beside wooden toy vehicles"
              className="aspect-16/9 w-full md:hidden"
              imageClassName="object-[78%_center]"
              sizes="100vw"
            />

            {/* Middle Copy + Right Checklist (no heavy border between them) */}
            <div className="grid flex-1 items-center gap-6 p-6 sm:grid-cols-[1.08fr_0.95fr] md:p-7">
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-leaf">
                  Supply Capabilities
                </p>
                <h2 className="mt-1.5 text-xl font-extrabold leading-tight text-leaf-dark sm:text-2xl">
                  Flexible Supply for{" "}
                  <span className="text-ember">Your Business Needs</span>
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-ink/80 sm:text-sm">
                  Whether you need container-level shipments, regular repeat
                  orders or customized product lines, we offer flexible supply
                  solutions to meet your business requirements.
                </p>
              </div>

              <ul className="space-y-3">
                {supplyCapabilities.map((item, idx) => {
                  const isLeaf = idx % 2 === 0;
                  return (
                    <li
                      key={item.text}
                      className="flex items-center gap-2.5 text-xs font-medium text-ink/90 sm:text-sm"
                    >
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded-full text-white ${
                          isLeaf ? "bg-leaf" : "bg-ember"
                        }`}
                      >
                        <Icon
                          name="check"
                          className="size-3.5"
                          strokeWidth={2.5}
                        />
                      </span>
                      <span>{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Right Panel: Logistics & Shipping (Top copy + flush top-right ship, bottom 4 inline freight modes with subtle dividers) */}
        <Reveal x={20} y={0} delay={0.1} className="min-w-0">
          <div className="relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-cream/95">
            {/* Top band: Copy on left + flush top-right R3R NextGen container ship */}
            <div className="relative isolate flex flex-col justify-between sm:min-h-48 sm:flex-row">
              <div className="relative z-10 p-6 sm:max-w-[56%] md:p-7">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ember">
                  Logistics &amp; Shipping
                </p>
                <h2 className="mt-1.5 text-xl font-extrabold leading-tight text-leaf-dark sm:text-2xl">
                  Reliable Partnerships{" "}
                  <span className="text-leaf">for Smooth Delivery</span>
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-ink/80 sm:text-sm">
                  We work with trusted global logistics partners to ensure safe,
                  efficient and cost-effective delivery to your location, with
                  full tracking and documentation support.
                </p>
              </div>

              {/* Flush top-right container ship on sm+ with smooth left fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] sm:block"
              >
                <Image
                  src="/images/global-supply/cargo-ship.png"
                  alt=""
                  fill
                  sizes="(max-width: 1279px) 50vw, 26vw"
                  className="object-cover object-right"
                />
                <div className="absolute inset-0 bg-linear-to-r from-cream/95 via-cream/40 via-28% to-transparent" />
              </div>

              {/* Mobile ship preview */}
              <div className="px-6 pb-4 sm:hidden">
                <Media
                  src="global-supply/cargo-ship.png"
                  alt="R3R NextGen container cargo ship at port"
                  className="aspect-16/9 rounded-xl"
                  imageClassName="object-right"
                  sizes="100vw"
                />
              </div>
            </div>

            {/* Bottom 4 Freight Modes: clean inline columns with hairline dividers (no nested white boxes) */}
            <RevealGroup className="grid grid-cols-2 gap-y-5 px-4 pb-6 pt-3 sm:grid-cols-4 sm:gap-y-0 sm:divide-x sm:divide-leaf-dark/10 sm:px-3">
              {logisticsModes.map((mode, idx) => (
                <RevealItem key={mode.title} className="px-3 text-center">
                  <span
                    className={`mx-auto grid size-12 place-items-center rounded-full ${
                      idx % 2 === 0
                        ? "bg-leaf-soft text-leaf-dark"
                        : "bg-ember-soft text-ember-dark"
                    }`}
                  >
                    <Icon name={mode.icon} className="size-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-2.5 text-xs font-extrabold text-leaf-dark sm:text-[13px]">
                    {mode.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-snug text-muted">
                    {mode.text}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
