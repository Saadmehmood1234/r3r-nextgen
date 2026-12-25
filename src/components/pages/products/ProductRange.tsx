import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { productCategories } from "@/lib/data/products-data";

export default function ProductRange() {
  return (
    <section id="product-range" className="section-y scroll-mt-20 bg-[#fdfbf7]">
      <div className="container-page">
        <Reveal y={16}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-4">
              <span
                className="hidden h-px flex-1 max-w-20 bg-leaf-dark/40 sm:block"
                aria-hidden
              />
              <h2 className="text-3xl font-extrabold text-leaf-dark md:text-4xl">
                Explore Our <span className="text-ember">Product Range</span>
              </h2>
              <span
                className="hidden h-px flex-1 max-w-20 bg-ember/50 sm:block"
                aria-hidden
              />
            </div>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-ink/80 md:text-base">
              From traditional wooden toys to innovative learning products and
              children&apos;s furniture, our diverse range is designed to make
              learning enjoyable and play meaningful.
            </p>
          </div>
        </Reveal>

        <RevealGroup className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
          {productCategories.map((cat) => (
            <RevealItem key={cat.title} className="h-full">
              <Link
                href="/contact"
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#f9f4ec] px-2.5 pb-4 pt-3 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-soft"
              >
                <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-xl bg-[#f9f4ec]">
                  <Image
                    src={`/images/${cat.img}`}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 639px) 45vw, (max-width: 1279px) 22vw, 11vw"
                    className="object-contain p-1 transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col pt-3 text-center">
                  <h3 className="text-xs font-extrabold leading-snug text-leaf-dark transition-colors group-hover:text-ember sm:text-[13px]">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-ink/75">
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
