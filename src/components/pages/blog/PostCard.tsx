import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { formatPostDate, type CmsPostSummary } from "@/lib/cms";

export default function PostCard({ post }: { post: CmsPostSummary }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden border border-leaf-dark/10 transition duration-300 hover:-translate-y-1 hover:border-ember/40">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-16/10 w-full overflow-hidden bg-linear-to-br from-sand via-leaf-soft to-ember-soft/60"
      >
        {post.featuredImage ? (
          <Image
            src={post.featuredImage.url}
            alt={post.featuredImage.altText || post.title}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-leaf/40">
            <Icon name="leaf" className="h-12 w-12" />
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {post.categories.length > 0 && (
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {post.categories.slice(0, 2).map((cat, idx) => (
              <Link
                key={cat.slug}
                href={`/blog?category=${encodeURIComponent(cat.slug)}`}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors ${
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

        <h2 className="text-lg font-extrabold leading-snug text-leaf-dark transition-colors group-hover:text-ember">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>

        {post.excerpt && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
            {post.excerpt}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-sand pt-4 text-xs text-muted">
          <div className="min-w-0 truncate">
            <span className="font-semibold text-ink">{post.author.name}</span>
            <span aria-hidden className="mx-1.5">
              ·
            </span>
            <time dateTime={post.publishedAt}>
              {formatPostDate(post.publishedAt)}
            </time>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex shrink-0 items-center gap-1 font-bold text-ember transition-colors hover:text-ember-dark"
          >
            Read
            <Icon name="arrow" size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
