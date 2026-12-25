import { CheckList } from "@/components/ui/CheckList";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experienceHighlights } from "@/lib/data/products-data";

export default function MoreThanToys() {
  return (
    <section className="section-y bg-sand/40">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[0.95fr_1.15fr_1fr] lg:gap-10">
        <Reveal x={-24} y={0} className="min-w-0">
          <Media
            src="products/experiences.png"
            alt="Natural wooden toy house, tree and building blocks"
            className="aspect-16/10 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 32vw"
          />
        </Reveal>

        <div className="min-w-0">
          <SectionHeading
            title={
              <>
                More Than <span className="text-ember">Just Toys.</span>{" "}
                <span className="block text-leaf">We Create Experiences.</span>
              </>
            }
            titleColor="text-leaf-dark"
            text="We believe childhood should be filled with creativity, exploration and meaningful experiences. Our products are developed with attention to functionality, durability, child-friendly design and quality manufacturing."
          />
        </div>

        <Reveal
          y={20}
          delay={0.1}
          className="min-w-0 lg:border-l lg:border-leaf-dark/10 lg:pl-8"
        >
          <CheckList items={experienceHighlights} iconColor="text-leaf" />
        </Reveal>
      </div>
    </section>
  );
}
