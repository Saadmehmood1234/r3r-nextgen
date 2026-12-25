import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whiteLabelSteps } from "@/lib/data/white-label-data";

export default function WhiteLabelProcess() {
  return (
    <section className="section-y bg-sand/40">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            title={
              <>
                How Our{" "}
                <span className="text-ember">White Label Process</span> Works
              </>
            }
            titleColor="text-leaf-dark"
            text="A simple and efficient process to get your branded products to market."
          />
        </Reveal>

        <RevealGroup className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {whiteLabelSteps.map((item) => {
            const isLeaf = item.accent === "leaf";
            return (
              <RevealItem key={item.step} className="h-full">
                <article className="card relative flex h-full flex-col items-center border border-leaf-dark/10 p-5 text-center">
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-extrabold text-white ${
                      isLeaf ? "bg-leaf" : "bg-ember"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`mt-4 grid h-12 w-12 place-items-center rounded-full ${
                      isLeaf
                        ? "bg-leaf-soft text-leaf"
                        : "bg-ember-soft text-ember"
                    }`}
                  >
                    <Icon name={item.icon} className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-3 text-sm font-extrabold text-leaf-dark">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.text}
                  </p>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
