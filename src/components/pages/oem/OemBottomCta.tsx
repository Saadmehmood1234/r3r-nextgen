import { BackgroundImage } from "@/components/ui/BackgroundImage";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function OemBottomCta() {
  return (
    <section className="text-white">
      <BackgroundImage
        src="oem/cta.png"
        mobileSrc="oem/cta.png"
        alt="Natural wooden toy car and blocks"
        overlay="dark"
        sizes="100vw"
        className="min-h-68 bg-leaf-dark"
      >
        <div className="container-page py-4">
          <div className="max-w-lg">
            <Reveal y={20}>
              <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
                Let&apos;s Manufacture{" "}
                <span className="text-ember-soft">Your Next Product</span>
              </h2>
            </Reveal>
            <Reveal y={16} delay={0.1}>
              <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-base">
                Share your requirements and our team will get back to you with
                a custom manufacturing solution.
              </p>
            </Reveal>
            <Reveal y={14} delay={0.16}>
              <div className="mt-6">
                <Button href="/contact" variant="primary">
                  Request an OEM Quote
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </BackgroundImage>
    </section>
  );
}
