import Link from "next/link";
import { Media } from "@/components/ui/Media";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { productCategories } from "@/lib/data/products-data";

export default function ProductRange() {
  return (
    <section id="product-range" className="section-y scroll-mt-20 bg-cream">
      <div className="container-page">
        <Reveal y={16}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-4">
              <span
                className="hidden h-px flex-1 max-w-28 bg-leaf/30 sm:block"
                aria-hidden
              />
              <h2 className="text-3xl font-extrabold text-leaf-dark md:text-4xl">
                Explore Our <span className="text-ember">Product Range</span>
              </h2>
              <span
                className="hidden h-px flex-1 max-w-28 bg-ember/40 sm:block"
                aria-hidden
              />
            </div>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted md:text-base">
              From traditional wooden toys to innovative learning products and
              children&apos;s furniture, our diverse range is designed to make
              learning enjoyable and play meaningful.
            </p>
          </div>
        </Reveal>

        <RevealGroup className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-8">
          {productCategories.map((cat) => (
            <RevealItem key={cat.title} className="h-full">
              <Link
                href="/contact"
                className="card group flex h-full flex-col overflow-hidden border border-leaf-dark/10 bg-sand/40 transition duration-300 hover:-translate-y-1 hover:border-ember/40"
              >
                <Media
                  src={cat.img}
                  alt={cat.title}
                  className="aspect-square w-full shrink-0"
                  sizes="(max-width: 639px) 50vw, (max-width: 1279px) 25vw, 12vw"
                />
                <div className="flex flex-1 flex-col p-3 text-center">
                  <h3 className="text-xs font-extrabold leading-snug text-leaf-dark transition-colors group-hover:text-ember">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                    {cat.text}
                  </p>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
