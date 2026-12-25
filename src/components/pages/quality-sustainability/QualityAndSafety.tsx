import { CheckList } from "@/components/ui/CheckList";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { qualitySafetyPoints } from "@/lib/data/quality-sustainability-data";

export default function QualityAndSafety() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1fr_1.25fr_0.9fr] lg:gap-10">
        <Reveal x={-24} y={0} className="min-w-0">
          <Media
            src="quality-sustainability/kids-table-chairs.jpg"
            alt="Children's wooden table and two chairs in a bright room"
            className="aspect-16/10 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 33vw"
          />
        </Reveal>

        <div className="min-w-0">
          <Reveal y={16}>
            <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-ember sm:text-sm">
              <span>Quality &amp; Safety</span>
              <span
                aria-hidden
                className="inline-block h-0.5 w-12 rounded-full bg-leaf"
              />
            </p>
          </Reveal>
          <Reveal y={18} delay={0.05}>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-leaf-dark md:text-4xl">
              Because Products for Children{" "}
              <span className="text-leaf">Deserve Greater Care.</span>
            </h2>
          </Reveal>
          <Reveal y={16} delay={0.1}>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85">
              <p>
                We focus on age-appropriate design, suitable materials, careful
                surface finishing, stable construction and consistent product
                inspection.
              </p>
              <p>
                Our commitment is to make products that combine functionality,
                thoughtful design and dependable quality.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal
          y={20}
          delay={0.12}
          className="min-w-0 lg:border-l lg:border-leaf-dark/10 lg:pl-8"
        >
          <CheckList items={qualitySafetyPoints} iconColor="text-ember" />
        </Reveal>
      </div>
    </section>
  );
}
