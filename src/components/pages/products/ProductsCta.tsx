import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function ProductsCta() {
  return (
    <section className="bg-leaf-dark py-10 text-white md:py-12">
      <div className="container-page flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <Reveal y={20} className="max-w-2xl">
          <h2 className="text-2xl font-extrabold leading-tight md:text-3xl">
            Let&apos;s Create Something{" "}
            <span className="text-ember-soft">Meaningful Together.</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/85 md:text-base">
            Whether you are looking for ready-to-market products, customized
            designs or bulk manufacturing, R3R NEXTGEN is ready to discuss your
            requirements.
          </p>
        </Reveal>

        <Reveal y={16} delay={0.1} className="flex flex-wrap gap-3 shrink-0">
          <Button href="/contact" variant="primary">
            Request a Quote
          </Button>
          <Button href="/manufacturing/oem" variant="on-dark-outline" arrow={false}>
            Discuss Your Requirement
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
