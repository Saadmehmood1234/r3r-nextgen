import Image from "next/image";
import Link from "next/link";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import type { CmsPostPage } from "@/lib/cms";
import PostCard from "./PostCard";

type PostGridProps = {
  data: CmsPostPage;
  activeCategory?: string;
};

function pageHref(page: number, category?: string) {
  const q = new URLSearchParams();
  if (category) q.set("category", category);
  if (page > 1) q.set("page", String(page));
  const qs = q.toString();
  return qs ? `/blog?${qs}` : "/blog";
}

export default function PostGrid({ data, activeCategory }: PostGridProps) {
  if (data.items.length === 0) {
    return (
      <section className="overflow-hidden bg-cream">
        <div className="container-page flex flex-col items-center justify-center py-12 text-center sm:py-16">
          <Reveal y={16}>
            <h2 className="text-3xl font-extrabold tracking-tight text-leaf-dark sm:text-4xl">
              Articles <span className="text-ember">Coming Soon</span>
            </h2>
          </Reveal>

          <Reveal y={20} delay={0.08} className="mt-6 w-full max-w-2xl">
            <div className="relative mx-auto aspect-[800/420] w-full">
              <Image
                src="/images/blog-empty.svg"
                alt="Open craft journal with wooden toys"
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

  return (
    <section className="section-y bg-cream">
      <div className="container-page">
        <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((post) => (
            <RevealItem key={post.slug} className="h-full">
              <PostCard post={post} />
            </RevealItem>
          ))}
        </RevealGroup>

        {data.totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="mt-10 flex items-center justify-center gap-3"
          >
            {data.page > 1 ? (
              <Link
                href={pageHref(data.page - 1, activeCategory)}
                className="btn-leaf-outline px-5! py-2!"
              >
                Previous
              </Link>
            ) : (
              <span className="btn-muted pointer-events-none opacity-50 px-5! py-2!">
                Previous
              </span>
            )}

            <span className="text-sm font-semibold text-leaf-dark">
              Page {data.page} of {data.totalPages}
            </span>

            {data.page < data.totalPages ? (
              <Link
                href={pageHref(data.page + 1, activeCategory)}
                className="btn-primary px-5! py-2!"
              >
                Next
              </Link>
            ) : (
              <span className="btn-muted pointer-events-none opacity-50 px-5! py-2!">
                Next
              </span>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
