import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function OemBottomCta() {
  return (
    <section className="bg-cream py-8 md:py-10">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0d4228] text-white shadow-soft">
          {/* Desktop & tablet right-anchored wooden car & house blocks visual */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden md:block md:w-[58%] lg:w-[60%]"
          >
            <Image
              src="/images/oem/cta.jpg"
              alt=""
              fill
              sizes="(max-width: 767px) 0px, 60vw"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#0d4228] via-[#0d4228]/75 via-22% to-transparent" />
          </div>

          <div className="relative z-10 flex flex-col justify-center px-6 py-8 sm:px-8 md:min-h-60 md:max-w-[50%] md:px-10 md:py-9 lg:min-h-68 lg:px-12">
            <Reveal y={18}>
              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-[2.2rem]">
                Let&apos;s Manufacture{" "}
                <span className="text-ember-soft">Your Next Product</span>
              </h2>
            </Reveal>
            <Reveal y={14} delay={0.08}>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
                Share your requirements and our team will get back to you with a
                custom manufacturing solution.
              </p>
            </Reveal>
            <Reveal y={12} delay={0.14}>
              <div className="mt-5">
                <Button
                  href="/contact"
                  variant="primary"
                  className="rounded-xl! px-6! py-3! text-sm! font-bold!"
                >
                  Request an OEM Quote
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Mobile uncropped visual below text */}
          <div className="relative aspect-5/2 w-full md:hidden">
            <Image
              src="/images/oem/cta.jpg"
              alt="Natural wooden toy car and wooden house blocks"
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
