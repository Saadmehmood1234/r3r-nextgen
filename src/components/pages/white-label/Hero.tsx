import Image from "next/image";
import Link from "next/link";
import { Bar } from "@/components/ui/Bar";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function WhiteLabelHero() {
  return (
    <section className="overflow-hidden bg-[#faf6ef]">
      <div className="relative isolate mx-auto max-w-[90rem]">
        {/* Desktop & tablet right-anchored hero visual bounded to max-w-[90rem] so ultra-wide screens never zoom/crop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden md:block md:w-[58%] lg:w-[56%] xl:w-[54%]"
        >
          <Image
            src="/images/white-label/hero.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 0px, (max-width: 1440px) 56vw, 780px"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#faf6ef] via-[#faf6ef]/50 via-18% to-transparent" />
          <div className="absolute inset-y-0 right-0 hidden w-16 bg-linear-to-l from-[#faf6ef] to-transparent 2xl:block" />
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
            White Label Manufacturing
          </span>
        </nav>

        {/* Main Hero Content */}
        <div className="container-page relative z-10 flex flex-col justify-center py-8 md:min-h-104 md:py-12 lg:min-h-120">
          <div className="max-w-lg md:max-w-[46%] lg:max-w-xl">
            <Reveal y={16}>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-leaf-dark sm:text-sm">
                White Label Manufacturing
              </p>
              <div className="mt-1.5">
                <Bar />
              </div>
            </Reveal>

            <Reveal y={22} delay={0.05}>
              <h1 className="mt-3 text-3xl font-extrabold leading-[1.1] text-leaf-dark sm:text-4xl lg:text-5xl">
                Ready-to-Market{" "}
                <span className="block text-leaf">
                  Products Under{" "}
                  <span className="text-ember">Your Brand</span>
                </span>
              </h1>
            </Reveal>

            <Reveal y={18} delay={0.14}>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/90 md:text-base">
                Launch or expand your product line quickly with our white label
                manufacturing. Choose from our proven product range and get them
                under your own brand with customized packaging and branding.
              </p>
            </Reveal>

            <Reveal y={14} delay={0.22}>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/products" variant="primary">
                  Explore Product Range
                </Button>
                <Button href="/contact" variant="leaf-outline" arrow={false}>
                  Request a Product List
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Mobile uncropped hero visual below text */}
        <div className="relative aspect-16/10 w-full md:hidden">
          <Image
            src="/images/white-label/hero.jpg"
            alt="Wooden stacking ring, branded kraft box and wooden toy car"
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
