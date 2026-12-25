import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { experienceHighlights } from "@/lib/data/products-data";

export default function MoreThanToys() {
  return (
    <section className="overflow-hidden bg-[#fdfbf7]">
      <div className="relative isolate mx-auto max-w-[90rem]">
        {/* Flush-left wooden house & tree photo bounded to max-w-[90rem] */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[32%] lg:block xl:w-[34%]"
        >
          <Image
            src="/images/products/experiences.jpg"
            alt=""
            fill
            sizes="(max-width: 1440px) 34vw, 490px"
            className="object-cover object-left"
          />
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent via-75% to-[#fdfbf7]" />
          <div className="absolute inset-y-0 left-0 hidden w-12 bg-linear-to-r from-[#fdfbf7] to-transparent 2xl:block" />
        </div>

        <div className="container-page section-y">
          <div className="grid items-center gap-8 lg:grid-cols-[0.88fr_1.15fr_0.97fr] lg:gap-8">
            {/* Mobile & tablet photo (<lg) */}
            <Reveal x={-20} y={0} className="lg:hidden">
              <Media
                src="products/experiences.jpg"
                alt="Handcrafted wooden house blocks and green wooden tree"
                className="aspect-16/10 rounded-2xl shadow-soft"
                sizes="100vw"
              />
            </Reveal>

            {/* Spacer on lg+ */}
            <div className="hidden lg:block" aria-hidden="true" />

            {/* Middle copy with vertical left accent divider */}
            <Reveal
              y={18}
              className="min-w-0 border-l-2 border-ember/60 pl-5 lg:pl-6"
            >
              <h2 className="text-2xl font-extrabold leading-tight text-leaf-dark sm:text-3xl lg:text-[2rem]">
                More Than <span className="text-ember">Just Toys.</span>{" "}
                <span className="block text-leaf">We Create Experiences.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-[15px]">
                We believe childhood should be filled with creativity,
                exploration and meaningful experiences. Our products are
                developed with attention to functionality, durability,
                child-friendly design and quality manufacturing.
              </p>
            </Reveal>

            {/* Right 6-item checklist with subtle vertical hairline divider on lg+ */}
            <Reveal
              y={20}
              delay={0.1}
              className="min-w-0 lg:border-l lg:border-leaf-dark/15 lg:pl-7"
            >
              <ul className="space-y-2.5">
                {experienceHighlights.map((item, idx) => (
                  <li
                    key={item.text}
                    className="flex items-center gap-2.5 text-sm font-medium text-ink/90"
                  >
                    <span
                      className={`grid size-5 shrink-0 place-items-center rounded-full text-white ${
                        idx % 2 === 0 ? "bg-leaf" : "bg-ember"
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
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
