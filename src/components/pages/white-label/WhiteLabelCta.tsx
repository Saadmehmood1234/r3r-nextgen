import { BackgroundImage } from "@/components/ui/BackgroundImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function WhiteLabelCta() {
  return (
    <section className="text-white">
      <BackgroundImage
        src="white-label/cta.png"
        mobileSrc="white-label/cta.png"
        alt="Natural wooden toy car, house and blocks"
        overlay="dark"
        sizes="100vw"
        className="min-h-68 bg-leaf-dark"
      >
        <div className="container-page py-4">
          <div className="max-w-lg">
            <Reveal y={20}>
              <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
                Launch Your Branded{" "}
                <span className="text-ember-soft">Product Range Today</span>
              </h2>
            </Reveal>
            <Reveal y={16} delay={0.1}>
              <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-base">
                Choose from our ready product range and get it manufactured
                under your brand.
              </p>
            </Reveal>
            <Reveal y={14} delay={0.16}>
              <div className="mt-6">
                <Button href="/contact" variant="primary">
                  Request a White Label Quote
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </BackgroundImage>
    </section>
  );
}
