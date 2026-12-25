import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ArticleView from "@/components/pages/blog/ArticleView";
import { getPost, listSlugs } from "@/lib/cms";
import { site } from "@/lib/site";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  try {
    return (await listSlugs()).items.map((item) => ({ slug: item.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const found = await getPost(slug).catch(() => null);
  if (!found || "redirectTo" in found) return {};

  const p = found.post;
  const description = p.seo.description ?? p.excerpt ?? undefined;

  return {
    title: p.seo.title ?? p.title,
    description,
    alternates: { canonical: p.seo.canonicalUrl ?? `/blog/${p.slug}` },
    robots: p.seo.noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title: p.seo.ogTitle ?? p.seo.title ?? p.title,
      description: p.seo.ogDescription ?? description,
      publishedTime: p.publishedAt,
      modifiedTime: p.updatedAt,
      authors: [p.author.name],
      images: p.featuredImage
        ? [
            {
              url: p.featuredImage.url,
              alt: p.featuredImage.altText,
              width: p.featuredImage.width ?? undefined,
              height: p.featuredImage.height ?? undefined,
            },
          ]
        : undefined,
    },
    twitter: { card: p.featuredImage ? "summary_large_image" : "summary" },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const found = await getPost(slug);
  if (!found) notFound();
  if ("redirectTo" in found) permanentRedirect(`/blog/${found.redirectTo}`);

  const p = found.post;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.seo.description ?? p.excerpt ?? undefined,
    datePublished: p.publishedAt,
    dateModified: p.updatedAt,
    author: { "@type": "Person", name: p.author.name },
    image: p.featuredImage?.url,
    mainEntityOfPage: p.seo.canonicalUrl ?? `${site.url}/blog/${p.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ArticleView
        title={p.title}
        author={p.author.name}
        publishedAt={p.publishedAt}
        image={p.featuredImage}
        html={p.contentHtml}
        categories={p.categories}
        tags={p.tags}
      />
    </>
  );
}
