import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { CmsTerm } from "@/lib/cms";

type BlogHeroProps = {
  categories: (CmsTerm & { postCount: number })[];
  activeCategory?: string;
};

export default function BlogHero({
  categories,
  activeCategory,
}: BlogHeroProps) {
  return (
    <section className="bg-linear-to-b from-sand to-cream py-12 md:py-16">
      <div className="container-page">
        <Reveal y={16}>
          <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-ember sm:text-sm">
            <span>Journal &amp; Insights</span>
            <span
              aria-hidden
              className="inline-block h-0.5 w-12 rounded-full bg-leaf"
            />
          </p>
        </Reveal>
        <Reveal y={20} delay={0.05}>
          <h1 className="mt-2 text-4xl font-extrabold leading-tight text-leaf-dark md:text-5xl">
            Stories, Play &amp;{" "}
            <span className="text-leaf">Sustainable</span>{" "}
            <span className="text-ember">Manufacturing</span>
          </h1>
        </Reveal>
        <Reveal y={16} delay={0.1}>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            Insights on child-safe wooden toys, sustainable craftsmanship,
            OEM &amp; white-label manufacturing, and global toy safety
            standards from the R3R NextGen team.
          </p>
        </Reveal>

        {categories.length > 0 && (
          <Reveal y={14} delay={0.14}>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                href="/blog"
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  !activeCategory
                    ? "bg-leaf-dark text-white"
                    : "border border-leaf-dark/15 bg-white text-leaf-dark hover:border-ember hover:text-ember"
                }`}
              >
                All Articles
              </Link>
              {categories.map((cat) => {
                const isActive = activeCategory === cat.slug;
                return (
                  <Link
                    key={cat.slug}
                    href={`/blog?category=${encodeURIComponent(cat.slug)}`}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                      isActive
                        ? "bg-ember text-white"
                        : "border border-leaf-dark/15 bg-white text-leaf-dark hover:border-ember hover:text-ember"
                    }`}
                  >
                    {cat.name}
                    {cat.postCount > 0 && (
                      <span className="ml-1.5 opacity-75">
                        ({cat.postCount})
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
