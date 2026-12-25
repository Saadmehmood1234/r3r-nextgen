import Link from "next/link";
import { Hero } from "@/components/sections/Hero";

export default function OemHeroSection() {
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
            OEM Manufacturing
          </span>
        </nav>
      </div>

      <Hero
        eyebrow="OEM Manufacturing"
        eyebrowColor="md:text-ember text-ember-soft"
        image={{
          src: "oem/hero.png",
          mobileSrc: "oem/hero.png",
          alt: "Custom wooden toy car, stacking rainbow and wooden house",
          overlay: "light-left",
          mobileOverlay: "dark",
        }}
        heading={
          <>
            <span className="md:text-leaf-dark">Custom Manufacturing</span>{" "}
            <span className="block md:text-leaf">
              for <span className="md:text-ember">Your Brand</span>
            </span>
          </>
        }
        description="Bring your ideas to life with our end-to-end OEM manufacturing. We develop, manufacture and deliver high-quality wooden toys and children's furniture as per your specifications."
        buttons={{
          primary: {
            label: "Start Your OEM Project",
            href: "/contact",
            variant: "primary",
          },
          secondary: {
            label: "Download Capabilities",
            href: "/oem-white-label#capabilities",
            variant: "leaf-outline",
            arrow: false,
          },
        }}
        showFeatures={false}
      />
    </div>
  );
}
