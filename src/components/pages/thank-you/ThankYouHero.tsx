import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";

export function ThankYouHero() {
  return (
    <section className="overflow-hidden bg-cream">
      <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-12 text-center sm:py-16 lg:py-20">
        <Reveal y={16}>
          <h1 className="text-3xl font-extrabold tracking-tight text-leaf-dark sm:text-4xl md:text-5xl">
            Thank You for <span className="text-ember">Reaching Out</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            We&apos;ve received your message and will get back to you soon.
          </p>
        </Reveal>

        <Reveal y={20} delay={0.08} className="mt-8 w-full max-w-2xl">
          <div className="relative mx-auto aspect-[800/420] w-full">
            <Image
              src="/images/thank-you.svg"
              alt="Thank you confirmation envelope with wooden toys"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-contain"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
