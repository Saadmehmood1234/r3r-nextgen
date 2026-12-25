import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { manufacturingExpertise } from "@/lib/data/products-data";

export default function ManufacturingExpertise() {
  return (
    <section className="overflow-hidden bg-[#fdfbf7]">
      <div className="relative isolate mx-auto max-w-[90rem]">
        {/* Flush-left wooden rainbow, tree & house bounded to max-w-[90rem] */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[38%] lg:block xl:w-[40%]"
        >
          <Image
            src="/images/products/expertise-rainbow.jpg"
            alt=""
            fill
            sizes="(max-width: 1440px) 40vw, 576px"
            className="object-cover object-left"
          />
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent via-75% to-[#fdfbf7]" />
          <div className="absolute inset-y-0 left-0 hidden w-12 bg-linear-to-r from-[#fdfbf7] to-transparent 2xl:block" />
        </div>

        <div className="container-page section-y">
          <div className="grid items-center gap-8 lg:grid-cols-[0.82fr_1.48fr] lg:gap-10">
            {/* Mobile & tablet visual (<lg) */}
            <Reveal x={-20} y={0} className="lg:hidden">
              <Media
                src="products/expertise-rainbow.jpg"
                alt="Wooden rainbow stacker, green wooden tree and wooden house blocks"
                className="aspect-16/10 rounded-2xl shadow-soft"
                sizes="100vw"
              />
            </Reveal>

            {/* Spacer on lg+ */}
            <div className="hidden lg:block" aria-hidden="true" />

            <div className="min-w-0">
              <Reveal y={18} className="border-l-2 border-leaf-dark pl-5">
                <h2 className="text-2xl font-extrabold leading-tight text-leaf-dark sm:text-3xl lg:text-[2rem]">
                  Your Ideas.{" "}
                  <span className="text-ember">Our Manufacturing</span>{" "}
                  <span className="text-leaf">Expertise.</span>
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/85 sm:text-base">
                  We partner with brands, retailers, distributors and
                  institutional buyers to develop and manufacture customized
                  wooden toys and children&apos;s furniture.
                </p>
              </Reveal>

              <RevealGroup className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
                {manufacturingExpertise.map((item) => {
                  const isEmber = item.accent === "ember";
                  return (
                    <RevealItem key={item.title} className="h-full">
                      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-leaf-dark/10 bg-white px-3 py-5 text-center shadow-[0_2px_10px_-4px_rgb(23_54_31/0.08)] transition duration-200 hover:-translate-y-0.5 hover:border-ember/35">
                        <span
                          className={isEmber ? "text-ember" : "text-leaf-dark"}
                        >
                          <Icon
                            name={item.icon}
                            className="size-9"
                            strokeWidth={1.6}
                          />
                        </span>
                        <p className="mt-3 text-xs font-extrabold leading-snug text-leaf-dark sm:text-[13px]">
                          {item.title}
                        </p>
                      </div>
                    </RevealItem>
                  );
                })}
              </RevealGroup>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
