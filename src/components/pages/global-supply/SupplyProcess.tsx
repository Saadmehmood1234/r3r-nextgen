import Icon from "@/components/ui/Icon";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { globalSupplySteps } from "@/lib/data/global-supply-data";

export default function SupplyProcess() {
  return (
    <section className="section-y bg-sand/40">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            eyebrow="Our Global Supply Process"
            eyebrowColor="text-ember"
            title={
              <>
                A Seamless Journey From{" "}
                <span className="text-leaf">Factory to Your Doorstep</span>
              </>
            }
            titleColor="text-leaf-dark"
          />
        </Reveal>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1.8fr_0.9fr]">
          <RevealGroup className="relative grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-0 lg:divide-x lg:divide-leaf-dark/10">
            {/* Dashed horizontal connector running through numbered circles on lg+ */}
            <span
              aria-hidden
              className="pointer-events-none absolute left-6 right-6 top-3.5 hidden border-t border-dashed border-leaf-dark/30 lg:block"
            />
            {globalSupplySteps.map((item) => {
              const isLeaf = item.accent === "leaf";
              return (
                <RevealItem
                  key={item.step}
                  className="relative flex flex-col items-start text-left lg:px-4 lg:first:pl-0 lg:last:pr-0"
                >
                  <span
                    className={`relative z-10 grid h-7 w-7 place-items-center rounded-full text-xs font-extrabold text-white shadow-sm ${
                      isLeaf ? "bg-leaf-dark" : "bg-ember"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`mt-4 ${isLeaf ? "text-leaf" : "text-ember"}`}
                  >
                    <Icon name={item.icon} className="h-8 w-8" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-3 text-sm font-extrabold leading-snug text-leaf-dark">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {item.text}
                  </p>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal x={24} y={0} delay={0.1} className="min-w-0">
            <Media
              src="global-supply/forklift-loading.jpg"
              alt="Forklift loading R3R NextGen export boxes into a shipping container"
              className="aspect-3/2 rounded-2xl shadow-soft"
              imageClassName="object-center"
              sizes="(max-width: 1023px) 100vw, 35vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
