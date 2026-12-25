import Image from "next/image";
import { Bar } from "@/components/ui/Bar";
import { CheckList } from "@/components/ui/CheckList";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { naturalMaterialsPoints } from "@/lib/data/quality-sustainability-data";

export default function NaturalMaterials() {
  return (
    <section className="overflow-hidden bg-[#ebf3e6]">
      <div className="relative isolate mx-auto max-w-[90rem]">
        {/* Right-side wooden train bounded to max-w-[90rem] with seamless fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[42%] lg:block xl:w-[40%]"
        >
          <Image
            src="/images/quality-sustainability/wooden-train.jpg"
            alt=""
            fill
            sizes="(max-width: 1440px) 42vw, 580px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#ebf3e6] via-[#ebf3e6]/60 via-25% to-transparent" />
          <div className="absolute inset-y-0 right-0 hidden w-16 bg-linear-to-l from-[#ebf3e6] to-transparent 2xl:block" />
        </div>

        <div className="container-page section-y">
          <div className="grid items-center gap-6 md:grid-cols-[1.05fr_1fr] lg:max-w-[64%] lg:gap-8">
            <Reveal x={-20} y={0} className="min-w-0">
              <h2 className="text-3xl font-extrabold leading-tight text-leaf-dark md:text-4xl">
                Natural Materials.{" "}
                <span className="block text-ember">Thoughtful Design.</span>
                <span className="block text-leaf">Lasting Value.</span>
              </h2>
              <div className="mt-3">
                <Bar />
              </div>
            </Reveal>

            <Reveal
              y={20}
              delay={0.08}
              className="min-w-0 md:border-l md:border-leaf-dark/15 md:pl-8"
            >
              <CheckList items={naturalMaterialsPoints} iconColor="text-leaf" />
            </Reveal>
          </div>

          {/* Clean responsive image below on mobile/tablet (<lg) */}
          <Reveal y={20} delay={0.12} className="mt-6 lg:hidden">
            <Media
              src="quality-sustainability/wooden-train.jpg"
              alt="Handcrafted wooden toy train with colorful blocks"
              className="aspect-16/9 rounded-2xl shadow-soft"
              sizes="100vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
