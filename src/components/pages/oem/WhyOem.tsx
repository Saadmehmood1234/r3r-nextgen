import Icon from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseOem } from "@/lib/data/oem-data";

export default function WhyOem() {
  return (
    <section className="section-y bg-white">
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
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-leaf-dark/10 bg-[#fdfbf7] px-4 py-6 text-center shadow-soft">
                  <span className={isEmber ? "text-ember" : "text-leaf"}>
                    <Icon
                      name={item.icon}
                      className="size-9"
                      strokeWidth={1.6}
                    />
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
