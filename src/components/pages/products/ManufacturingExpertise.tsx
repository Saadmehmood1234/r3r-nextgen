import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { manufacturingExpertise } from "@/lib/data/products-data";

export default function ManufacturingExpertise() {
  return (
    <section className="section-y bg-sand/40">
      <div className="container-page grid items-center gap-8 lg:grid-cols-[0.95fr_1.35fr] lg:gap-12">
        <Reveal x={-24} y={0} className="min-w-0">
          <Media
            src="products/expertise-rainbow.png"
            alt="Wooden rainbow stacker, house and building blocks"
            className="aspect-16/10 rounded-2xl shadow-soft"
            sizes="(max-width: 1023px) 100vw, 40vw"
          />
        </Reveal>

        <div className="min-w-0">
          <SectionHeading
            title={
              <>
                Your Ideas.{" "}
                <span className="text-ember">Our Manufacturing</span>{" "}
                <span className="text-leaf">Expertise.</span>
              </>
            }
            titleColor="text-leaf-dark"
            text="We partner with brands, retailers, distributors and institutional buyers to develop and manufacture customized wooden toys and children's furniture."
          />

          <RevealGroup className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {manufacturingExpertise.map((item) => {
              const isEmber = item.accent === "ember";
              return (
                <RevealItem key={item.title} className="h-full">
                  <div className="card flex h-full flex-col items-center justify-center border border-leaf-dark/10 p-4 text-center">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl ${
                        isEmber
                          ? "bg-ember-soft text-ember"
                          : "bg-leaf-soft text-leaf"
                      }`}
                    >
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <p className="mt-2.5 text-xs font-extrabold leading-snug text-leaf-dark">
                      {item.title}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
