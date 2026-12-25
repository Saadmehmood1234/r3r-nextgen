import Link from "next/link";
import { Hero } from "@/components/sections/Hero";

export default function WhiteLabelHero() {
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
            White Label Manufacturing
          </span>
        </nav>
      </div>

      <Hero
        eyebrow="White Label Manufacturing"
        eyebrowColor="md:text-ember text-ember-soft"
        image={{
          src: "white-label/hero.png",
          mobileSrc: "white-label/hero.png",
          alt: "Branded wooden toy packaging beside wooden stacking toys",
          overlay: "light-left",
          mobileOverlay: "dark",
        }}
        heading={
          <>
            <span className="md:text-leaf-dark">Ready-to-Market</span>{" "}
            <span className="block md:text-leaf">
              Products Under{" "}
              <span className="md:text-ember">Your Brand</span>
            </span>
          </>
        }
        description="Launch or expand your product line quickly with our white label manufacturing. Choose from our proven product range and get them under your own brand with customized packaging and branding."
        buttons={{
          primary: {
            label: "Explore Product Range",
            href: "/products",
            variant: "primary",
          },
          secondary: {
            label: "Request a Product List",
            href: "/contact",
            variant: "leaf-outline",
            arrow: false,
          },
        }}
        showFeatures={false}
      />
    </div>
  );
}
