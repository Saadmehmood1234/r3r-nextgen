import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whiteLabelServices } from "@/lib/data/white-label-data";

export default function WhiteLabelServices() {
  return (
    <section className="section-y bg-[#fdfbf7]">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-12">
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
          <ul className="mt-5 space-y-2.5">
            {whiteLabelServices.map((item, idx) => (
              <li
                key={item.text}
                className="flex items-center gap-2.5 text-sm font-medium text-ink/90 sm:text-[15px]"
              >
                <span
                  className={`grid size-5 shrink-0 place-items-center rounded-full text-white ${
                    idx % 2 === 0 ? "bg-leaf" : "bg-ember"
                  }`}
                >
                  <Icon name="check" className="size-3.5" strokeWidth={2.5} />
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal x={24} y={0} delay={0.1} className="min-w-0">
          <Media
            src="white-label/services-box.jpg"
            alt="Branded wooden toys, blocks and customized packaging box"
            className="aspect-2/1 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 52vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
