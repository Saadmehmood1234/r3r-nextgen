import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";

export function NotFoundHero() {
  return (
    <section className="overflow-hidden bg-cream">
      <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-12 text-center sm:py-16 lg:py-20">
        <Reveal y={16}>
          <p className="font-display text-7xl font-extrabold leading-none tracking-tight text-leaf-dark sm:text-8xl md:text-[7.5rem]">
            4<span className="text-ember">0</span>4
          </p>
        </Reveal>

        <Reveal y={18} delay={0.06}>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-leaf-dark sm:text-3xl md:text-4xl">
            Oops! This Piece <span className="text-ember">Went Missing</span>
          </h1>
        </Reveal>

        <Reveal y={20} delay={0.12} className="mt-8 w-full max-w-2xl">
          <div className="relative mx-auto aspect-[800/420] w-full">
            <Image
              src="/images/not-found.svg"
              alt="Handcrafted wooden toy puzzle with a missing piece"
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
