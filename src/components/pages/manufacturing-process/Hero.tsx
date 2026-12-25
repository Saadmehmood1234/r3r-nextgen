import Image from "next/image";
import Link from "next/link";
import { Bar } from "@/components/ui/Bar";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function ProcessHero() {
  return (
    <section className="overflow-hidden bg-[#f5efe6]">
      <div className="relative isolate mx-auto max-w-[90rem]">
        {/* Desktop & tablet hero visual bounded to max-w-[90rem] so ultra-wide screens never zoom/crop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden md:block"
        >
          <Image
            src="/images/oem-white-label/hero1.png"
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 0px, (max-width: 1440px) 100vw, 1440px"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#f5efe6] via-[#f5efe6]/85 via-38% to-transparent" />
          <div className="absolute inset-y-0 left-0 hidden w-16 bg-linear-to-r from-[#f5efe6] to-transparent 2xl:block" />
          <div className="absolute inset-y-0 right-0 hidden w-16 bg-linear-to-l from-[#f5efe6] to-transparent 2xl:block" />
        </div>

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="container-page relative z-10 flex flex-wrap items-center gap-2 pt-4 text-xs text-muted"
        >
          <Link href="/" className="transition-colors hover:text-ember">
            Home
          </Link>
          <span aria-hidden>&gt;</span>
          <Link
            href="/manufacturing"
            className="transition-colors hover:text-ember"
          >
            Manufacturing
          </Link>
          <span aria-hidden>&gt;</span>
          <span className="font-semibold text-leaf-dark">
            Manufacturing Process
          </span>
        </nav>

        {/* Main Hero Content */}
        <div className="container-page relative z-10 flex flex-col justify-center py-8 md:min-h-108 md:py-12 lg:min-h-124">
          <div className="max-w-lg md:max-w-[46%] lg:max-w-xl">
            <Reveal y={16}>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-ember sm:text-sm">
                Manufacturing Process
              </p>
              <div className="mt-1.5">
                <Bar />
              </div>
            </Reveal>

            <Reveal y={22} delay={0.05}>
              <h1 className="mt-3 text-3xl font-extrabold leading-[1.1] text-leaf-dark sm:text-4xl lg:text-5xl">
                Our End-to-End{" "}
                <span className="block text-leaf">
                  Manufacturing{" "}
                  <span className="text-ember">Approach</span>
                </span>
              </h1>
            </Reveal>

            <Reveal y={18} delay={0.14}>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/90 md:text-base">
                A structured, transparent and quality-driven manufacturing
                process from initial concept and material selection to scalable
                production, branding and global dispatch.
              </p>
            </Reveal>

            <Reveal y={14} delay={0.22}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="#inquiry" variant="primary">
                  Start a Partnership
                </Button>
                <Button
                  href="#capabilities"
                  variant="leaf-outline"
                  arrow={false}
                >
                  View Our Capabilities
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Mobile uncropped hero visual below text */}
        <div className="relative aspect-16/10 w-full md:hidden">
          <Image
            src="/images/oem-white-label/mobile-hero.png"
            alt="Wooden toys and children's furniture manufactured by R3R NextGen"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
