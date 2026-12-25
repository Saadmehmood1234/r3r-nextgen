import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";

export default function OurApproach() {
  return (
    <section id="our-approach" className="section-y scroll-mt-20 bg-cream">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">
        <Reveal x={-24} y={0} className="min-w-0">
          <Media
            src="quality-sustainability/wood-planks.jpg"
            alt="Smoothly planed natural wooden planks with fresh green leaves"
            className="aspect-16/10 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 46vw"
          />
        </Reveal>

        <div className="min-w-0">
          <Reveal y={16}>
            <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-ember sm:text-sm">
              <span>Our Approach</span>
              <span
                aria-hidden
                className="inline-block h-0.5 w-12 rounded-full bg-leaf"
              />
            </p>
          </Reveal>
          <Reveal y={18} delay={0.05}>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-leaf-dark md:text-4xl">
              Creating Better Products{" "}
              <span className="block">
                Begins With <span className="text-leaf">Better Choices.</span>
              </span>
            </h2>
          </Reveal>
          <Reveal y={16} delay={0.12}>
            <div className="mt-4 max-w-xl space-y-3 text-sm leading-relaxed text-ink/85 md:text-base">
              <p>
                For us, sustainability is not a single initiative. It is a
                responsibility that influences how we design, source,
                manufacture and deliver our products.
              </p>
              <p>
                Our goal is simple: create products that children can enjoy,
                parents can trust and businesses can confidently bring to
                market.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
