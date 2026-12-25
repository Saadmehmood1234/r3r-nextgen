import Icon from "@/components/ui/Icon";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerPoints } from "@/lib/data/oem-white-label-data";
import Image from "next/image";

export default function WhyPartnerOem() {
  return (
    <section className="section-y bg-sand/40">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            className="text-center [&_p]:mx-auto"
            eyebrow="Our Strengths"
            title={
              <>
                Why Partner With{" "}
                <span className="text-ember">R3R NextGen?</span>
              </>
            }
            text="A reliable manufacturing partner for high-quality, safe and sustainable wooden toys and children's furniture."
          />
        </Reveal>
        <RevealGroup className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {partnerPoints.map((p) => (
            <RevealItem key={p.title} className="h-full">
              <div className="bg-[#FFFFFF] rounded-2xl h-full border border-leaf-dark/5 p-5 text-center">
                <div className="mx-auto flex h-18 w-18 items-center justify-center overflow-hidden rounded-full">
                  <Image
                    src={p.image}
                    alt=""
                    width={56}
                    height={56}
                    sizes="56px"
                    className="h-full w-full object-contain p-2"
                  />
                </div>

                <h3 className="mt-3 min-h-12 text-base font-extrabold leading-tight text-leaf-dark">
                  {p.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  {p.text}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
