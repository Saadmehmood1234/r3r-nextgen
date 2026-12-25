import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleView from "@/components/pages/blog/ArticleView";
import { getCmsApiBaseUrl } from "@/lib/cms";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

interface PreviewPost {
  title: string;
  status: string;
  contentHtml: string;
  publishedAt: string | null;
  author: { name: string };
  featuredImage: { url: string; altText: string } | null;
  previewExpiresAt: string;
}

export default async function BlogPreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const apiUrl = getCmsApiBaseUrl();
  const { token } = await searchParams;

  if (!apiUrl || typeof token !== "string" || token.length < 20) {
    notFound();
  }

  const res = await fetch(`${apiUrl}/preview`, {
    headers: { "x-preview-token": token },
    cache: "no-store",
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`Preview failed (${res.status})`);

  const p = ((await res.json()) as { data: PreviewPost }).data;

  return (
    <ArticleView
      title={p.title}
      author={p.author.name}
      publishedAt={p.publishedAt}
      image={
        p.featuredImage
          ? { ...p.featuredImage, width: null, height: null }
          : null
      }
      html={p.contentHtml}
      previewBanner={`Preview of a ${p.status} post (not public). Link expires ${new Date(
        p.previewExpiresAt,
      ).toLocaleString("en-IN", { timeZone: "UTC" })} UTC.`}
    />
  );
}
