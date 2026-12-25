import { CheckList } from "@/components/ui/CheckList";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whiteLabelServices } from "@/lib/data/white-label-data";

export default function WhiteLabelServices() {
  return (
    <section className="section-y bg-cream">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <Reveal x={-20} y={0} className="min-w-0">
          <SectionHeading
            title={
              <>
                White Label <span className="text-leaf">Services</span>{" "}
                <span className="text-ember">Include</span>
              </>
            }
            titleColor="text-leaf-dark"
          />
          <CheckList items={whiteLabelServices} iconColor="text-leaf" />
        </Reveal>

        <Reveal x={24} y={0} delay={0.1} className="min-w-0">
          <Media
            src="white-label/services-box.png"
            alt="Branded wooden toys and customized packaging box"
            className="aspect-16/10 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 52vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
