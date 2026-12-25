import Link from "next/link";
import { Hero } from "@/components/sections/Hero";

export default function ProcessHero() {
  return (
    <div>
      <div className="border-b border-sand bg-cream/80">
        <nav
          aria-label="Breadcrumb"
          className="container-page flex flex-wrap items-center gap-2 py-2.5 text-xs text-muted"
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
      </div>

      <Hero
        eyebrow="Manufacturing Process"
        eyebrowColor="md:text-ember text-ember-soft"
        image={{
          src: "oem-white-label/hero1.png",
          mobileSrc: "oem-white-label/mobile-hero.png",
          alt: "Wooden toys and children's furniture manufactured by R3R NextGen",
          overlay: "light-left",
          mobileOverlay: "dark",
        }}
        heading={
          <>
            <span className="md:text-leaf-dark">Our End-to-End</span>{" "}
            <span className="block md:text-leaf">
              Manufacturing{" "}
              <span className="md:text-ember">Approach</span>
            </span>
          </>
        }
        description="A structured, transparent and quality-driven manufacturing process from initial concept and material selection to scalable production, branding and global dispatch."
        buttons={{
          primary: {
            label: "Start a Partnership",
            href: "#inquiry",
            variant: "primary",
          },
          secondary: {
            label: "View Our Capabilities",
            href: "#capabilities",
            variant: "leaf-outline",
            arrow: false,
          },
        }}
        showFeatures={false}
      />
    </div>
  );
}
