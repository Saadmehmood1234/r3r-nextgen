import { CheckList } from "@/components/ui/CheckList";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { manufacturingResponsibilityPoints } from "@/lib/data/quality-sustainability-data";

export default function OurManufacturing() {
  return (
    <section className="section-y bg-sand/40">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1.05fr_0.9fr_1.15fr] lg:gap-10">
        <div className="min-w-0">
          <Reveal y={16}>
            <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-leaf sm:text-sm">
              <span>Our Manufacturing</span>
              <span
                aria-hidden
                className="inline-block h-0.5 w-12 rounded-full bg-ember"
              />
            </p>
          </Reveal>
          <Reveal y={18} delay={0.05}>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-leaf-dark md:text-4xl">
              Manufacturing With{" "}
              <span className="text-ember">Responsibility</span> at Every Step.
            </h2>
          </Reveal>
          <Reveal y={16} delay={0.1}>
            <p className="mt-3 text-sm leading-relaxed text-ink/85">
              We emphasize efficient processes, skilled workmanship and
              effective use of resources to create high-quality products with
              greater care for tomorrow.
            </p>
          </Reveal>
        </div>

        <Reveal
          y={20}
          delay={0.08}
          className="min-w-0 lg:border-l lg:border-leaf-dark/10 lg:pl-8"
        >
          <CheckList
            items={manufacturingResponsibilityPoints}
            iconColor="text-leaf"
          />
        </Reveal>

        <Reveal x={24} y={0} delay={0.12} className="min-w-0">
          <Media
            src="quality-sustainability/craftsman-machine.jpg"
            alt="R3R NextGen woodworker operating modern woodworking machinery"
            className="aspect-16/10 rounded-2xl shadow-soft"
            imageClassName="object-[center_20%]"
            sizes="(max-width: 1023px) 100vw, 38vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
