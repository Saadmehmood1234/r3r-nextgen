import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseOem } from "@/lib/data/oem-data";

export default function WhyOem() {
  return (
    <section className="section-y bg-leaf-soft/60">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            title={
              <>
                Why Choose <span className="text-ember">R3R NextGen</span> for{" "}
                <span className="text-leaf">OEM?</span>
              </>
            }
            titleColor="text-leaf-dark"
          />
        </Reveal>

        <RevealGroup className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {whyChooseOem.map((item) => {
            const isEmber = item.accent === "ember";
            return (
              <RevealItem key={item.title} className="h-full">
                <div className="card flex h-full flex-col items-center justify-center p-5 text-center">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-full ${
                      isEmber
                        ? "bg-ember-soft text-ember"
                        : "bg-leaf-soft text-leaf"
                    }`}
                  >
                    <Icon name={item.icon} className="h-6 w-6" />
                  </span>
                  <p className="mt-3 text-sm font-extrabold leading-snug text-leaf-dark">
                    {item.title}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
