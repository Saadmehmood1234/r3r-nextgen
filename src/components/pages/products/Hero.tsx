import { Hero } from "@/components/sections/Hero";

export default function ProductsHero() {
  return (
    <Hero
      eyebrow="Natural Play. Brighter Tomorrows."
      eyebrowColor="md:text-ember text-ember-soft"
      image={{
        src: "products/hero.jpg",
        mobileSrc: "products/hero-mobile.png",
        alt: "Child playing with colorful wooden stacking rings and toy car",
        overlay: "none",
        mobileOverlay: "dark",
      }}
      heading={
        <>
          <span className="md:text-leaf-dark">Thoughtfully Crafted</span>{" "}
          <span className="block md:text-leaf">
            Wooden Toys &amp;{" "}
            <span className="md:text-ember">Children&apos;s Furniture</span>
          </span>
        </>
      }
      description="At R3R NEXTGEN, we design and manufacture thoughtfully crafted wooden toys and children's furniture that encourage creativity, inspire learning and support childhood development. Our products combine purposeful design, quality craftsmanship and a commitment to safe, sustainable play."
      buttons={{
        primary: {
          label: "Explore Our Products",
          href: "#product-range",
          variant: "primary",
        },
        secondary: {
          label: "Request a Quote",
          href: "/contact",
          variant: "leaf-outline",
          arrow: false,
        },
      }}
      showFeatures={false}
    />
  );
}
