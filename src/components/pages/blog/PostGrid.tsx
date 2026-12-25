import Link from "next/link";
import Icon from "@/components/ui/Icon";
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
      <section className="section-y bg-cream">
        <div className="container-page">
          <Reveal y={16}>
            <div className="card mx-auto max-w-xl border border-leaf-dark/10 bg-sand/40 p-8 text-center md:p-12">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf-soft text-leaf">
                <Icon name="leaf" className="h-7 w-7" />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-leaf-dark">
                Articles Coming Soon
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We&apos;re preparing stories on sustainable wooden toys,
                children&apos;s furniture, and responsible manufacturing. Check
                back soon or get in touch with our team.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {activeCategory && (
                  <Link href="/blog" className="btn-leaf-outline">
                    View All Articles
                  </Link>
                )}
                <Link href="/contact" className="btn-primary">
                  Contact Us
                </Link>
              </div>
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
