import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { oemJourneySteps } from "@/lib/data/oem-data";

export default function OemProcessSteps() {
  return (
    <section className="section-y bg-sand/40">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            title={
              <>
                Our <span className="text-ember">OEM Manufacturing</span>{" "}
                Process
              </>
            }
            titleColor="text-leaf-dark"
            text="From idea to ready products, we manage the complete manufacturing journey."
          />
        </Reveal>

        <RevealGroup className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {oemJourneySteps.map((item) => {
            const isLeaf = item.accent === "leaf";
            return (
              <RevealItem key={item.step} className="h-full">
                <article className="card flex h-full flex-col items-center border border-leaf-dark/10 p-4 text-center">
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-extrabold text-white ${
                      isLeaf ? "bg-leaf" : "bg-ember"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`mt-4 grid h-11 w-11 place-items-center rounded-full ${
                      isLeaf
                        ? "bg-leaf-soft text-leaf"
                        : "bg-ember-soft text-ember"
                    }`}
                  >
                    <Icon name={item.icon} className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-3 text-xs font-extrabold leading-snug text-leaf-dark sm:text-sm">
                    {item.title}
                  </h3>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
