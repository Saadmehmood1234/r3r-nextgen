import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogHero from "@/components/pages/blog/BlogHero";
import PostGrid from "@/components/pages/blog/PostGrid";
import { listCategories, listPosts, parsePage } from "@/lib/cms";

type SearchParams = Promise<{ page?: string; category?: string }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const { page: rawPage, category } = await searchParams;
  const page = parsePage(rawPage);
  const title =
    page > 1 ? `Blog — Page ${page}` : "Blog & Insights";
  const canonical =
    category
      ? `/blog?category=${encodeURIComponent(category)}${page > 1 ? `&page=${page}` : ""}`
      : page > 1
        ? `/blog?page=${page}`
        : "/blog";

  return {
    title,
    description:
      "Read insights on sustainable wooden toys, children's furniture, OEM & white-label manufacturing, and child safety from R3R NextGen.",
    alternates: { canonical },
  };
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { page: rawPage, category } = await searchParams;
  const page = parsePage(rawPage);

  const [postsData, categories] = await Promise.all([
    listPosts({ page, limit: 9, category }).catch((err) => {
      console.error("BlogPage listPosts failed:", err);
      return {
        items: [],
        page: 1,
        limit: 9,
        total: 0,
        totalPages: 1,
      };
    }),
    listCategories().catch((err) => {
      console.error("BlogPage listCategories failed:", err);
      return [];
    }),
  ]);

  if (postsData.total > 0 && page > postsData.totalPages) {
    notFound();
  }

  return (
    <>
      <BlogHero categories={categories} activeCategory={category} />
      <PostGrid data={postsData} activeCategory={category} />
    </>
  );
}
