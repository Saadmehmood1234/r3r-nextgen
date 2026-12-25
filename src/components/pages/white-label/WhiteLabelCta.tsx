import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function WhiteLabelCta() {
  return (
    <section className="bg-cream py-8 md:py-10">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0d4228] text-white shadow-soft">
          {/* Desktop & tablet right-anchored wooden car, house & blocks visual (~60% width so roof & wheels never crop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden md:block md:w-[60%] lg:w-[62%]"
          >
            <Image
              src="/images/white-label/cta.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 0px, 62vw"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#0d4228] via-[#0d4228]/75 via-22% to-transparent" />
          </div>

          <div className="relative z-10 flex flex-col justify-center px-6 py-8 sm:px-8 md:min-h-60 md:max-w-[48%] md:px-10 md:py-9 lg:min-h-68 lg:px-12">
            <Reveal y={18}>
              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-[2.2rem]">
                Launch Your Branded{" "}
                <span className="block">Product Range Today</span>
              </h2>
            </Reveal>
            <Reveal y={14} delay={0.08}>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
                Choose from our ready product range and get it manufactured
                under your brand.
              </p>
            </Reveal>
            <Reveal y={12} delay={0.14}>
              <div className="mt-5">
                <Button
                  href="/contact"
                  variant="primary"
                  className="rounded-xl! px-6! py-3! text-sm! font-bold!"
                >
                  Request a White Label Quote
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Mobile uncropped visual below text */}
          <div className="relative aspect-5/2 w-full md:hidden">
            <Image
              src="/images/white-label/cta.jpg"
              alt="Natural wooden toy car, wooden house and blocks"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
