import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { formatPostDate, type CmsImage, type CmsTerm } from "@/lib/cms";

type ArticleViewProps = {
  title: string;
  author: string;
  publishedAt: string | null;
  image: CmsImage | null;
  html: string;
  categories?: CmsTerm[];
  tags?: CmsTerm[];
  previewBanner?: string;
};

export default function ArticleView({
  title,
  author,
  publishedAt,
  image,
  html,
  categories = [],
  tags = [],
  previewBanner,
}: ArticleViewProps) {
  return (
    <div className="bg-cream pb-16">
      {/* Breadcrumb */}
      <div className="border-b border-sand bg-cream/80">
        <nav
          aria-label="Breadcrumb"
          className="container-page flex flex-wrap items-center gap-2 py-2.5 text-xs text-muted"
        >
          <Link href="/" className="transition-colors hover:text-ember">
            Home
          </Link>
          <span aria-hidden>&gt;</span>
          <Link href="/blog" className="transition-colors hover:text-ember">
            Blog
          </Link>
          <span aria-hidden>&gt;</span>
          <span className="line-clamp-1 font-semibold text-leaf-dark">
            {title}
          </span>
        </nav>
      </div>

      <article className="mx-auto w-full max-w-4xl px-5 pt-8 sm:px-8 md:pt-12">
        {previewBanner && (
          <div className="mb-6 rounded-xl border border-ember/30 bg-ember-soft px-4 py-3 text-xs font-semibold text-ember-dark">
            {previewBanner}
          </div>
        )}

        {categories.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((cat, idx) => (
              <Link
                key={cat.slug}
                href={`/blog?category=${encodeURIComponent(cat.slug)}`}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  idx % 2 === 0
                    ? "bg-leaf-soft text-leaf-dark hover:bg-leaf hover:text-white"
                    : "bg-ember-soft text-ember-dark hover:bg-ember hover:text-white"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        )}

        <h1 className="text-3xl font-extrabold leading-tight text-leaf-dark sm:text-4xl md:text-5xl">
          {title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-sand pb-6 text-sm text-muted">
          <span className="inline-flex items-center gap-2 font-semibold text-ink">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-leaf-soft text-leaf">
              <Icon name="user" size={14} />
            </span>
            {author}
          </span>
          {publishedAt && (
            <time dateTime={publishedAt} className="inline-flex items-center gap-1.5">
              <Icon name="clock" size={14} className="text-ember" />
              {formatPostDate(publishedAt)}
            </time>
          )}
        </div>

        {image && (
          <div className="mt-7 overflow-hidden rounded-2xl bg-sand shadow-soft">
            <Image
              src={image.url}
              alt={image.altText || title}
              width={image.width ?? 1200}
              height={image.height ?? 675}
              priority
              sizes="(max-width: 896px) 100vw, 832px"
              className="h-auto w-full object-cover"
            />
          </div>
        )}

        {/* contentHtml is generated and sanitized by the CMS API */}
        <div
          className="blog-content mt-8"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {tags.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-sand pt-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-muted">
              Tags:
            </span>
            {tags.map((tag) => (
              <span
                key={tag.slug}
                className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-leaf-dark"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-leaf-dark/10 bg-sand/60 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-base font-extrabold text-leaf-dark">
              Interested in partnering with R3R NextGen?
            </p>
            <p className="mt-1 text-sm text-muted">
              Explore our OEM, white-label and global supply capabilities.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button href="/blog" variant="leaf-outline" arrow={false}>
              Back to Blog
            </Button>
            <Button href="/contact" variant="primary">
              Enquire Now
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}
