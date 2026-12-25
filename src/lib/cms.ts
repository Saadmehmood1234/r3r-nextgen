export interface CmsTerm {
  name: string;
  slug: string;
}

export interface CmsImage {
  url: string;
  altText: string;
  width: number | null;
  height: number | null;
}

export interface CmsPostSummary {
  title: string;
  slug: string;
  excerpt: string | null;
  publishedAt: string;
  updatedAt: string;
  author: { name: string };
  featuredImage: CmsImage | null;
  categories: CmsTerm[];
  tags: CmsTerm[];
}

export interface CmsPost extends CmsPostSummary {
  contentHtml: string;
  seo: {
    title: string | null;
    description: string | null;
    canonicalUrl: string | null;
    ogTitle: string | null;
    ogDescription: string | null;
    noIndex: boolean;
  };
}

export interface CmsPostPage {
  items: CmsPostSummary[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CmsSite {
  name: string;
  defaultLocale: string;
  timezone: string;
  primaryDomain: string | null;
  contentChangedAt: string;
}

export interface CmsSlugs {
  items: {
    slug: string;
    publishedAt: string;
    updatedAt: string;
    noIndex: boolean;
    canonicalUrl: string | null;
  }[];
  total: number;
  truncated: boolean;
}

export class CmsError extends Error {
  constructor(
    public status: number,
    path: string,
  ) {
    super(`CMS request failed (${status}) for ${path}`);
  }
}

const DEFAULT_CMS_API_URL = "https://api.teknovia.in/api/v1";

function stripQuotes(val: string | undefined): string {
  const s = (val ?? "").trim();
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    return s.slice(1, -1).trim();
  }
  return s;
}

function getCmsConfig(): { apiUrl: string; siteKey: string } | null {
  const envKey = stripQuotes(process.env.CMS_SITE_KEY);
  const rawUrl = (
    stripQuotes(process.env.CMS_API_URL) || (envKey ? DEFAULT_CMS_API_URL : "")
  ).replace(/\/+$/, "");

  if (!rawUrl) {
    console.error("CMS: CMS_API_URL and CMS_SITE_KEY are not set");
    return null;
  }

  try {
    const parsed = new URL(rawUrl);
    if (
      !["http:", "https:"].includes(parsed.protocol) ||
      parsed.username ||
      parsed.password ||
      parsed.search ||
      parsed.hash
    ) {
      console.error("CMS: CMS_API_URL has invalid format");
      return null;
    }

    const cleanPath = parsed.pathname.replace(/\/+$/, "");

    // 1) https://api.teknovia.in/api/v1/public/<siteKey>
    const publicMatch = cleanPath.match(/^(.*\/api\/v1)\/public\/([^/]+)$/);
    if (publicMatch) {
      const apiUrl = `${parsed.origin}${publicMatch[1]}`;
      const siteKey = envKey || publicMatch[2];
      return siteKey ? { apiUrl, siteKey } : null;
    }

    // 2) https://api.teknovia.in/api/v1
    if (cleanPath.endsWith("/api/v1")) {
      if (!envKey) {
        console.error("CMS: CMS_SITE_KEY is not set");
        return null;
      }
      return { apiUrl: `${parsed.origin}${cleanPath}`, siteKey: envKey };
    }

    // 3) https://api.teknovia.in (bare origin -> append /api/v1)
    if (cleanPath === "") {
      if (!envKey) {
        console.error("CMS: CMS_SITE_KEY is not set");
        return null;
      }
      return { apiUrl: `${parsed.origin}/api/v1`, siteKey: envKey };
    }

    console.error(
      "CMS: CMS_API_URL path must end in /api/v1 or /api/v1/public/<key>",
    );
    return null;
  } catch {
    console.error("CMS: CMS_API_URL is not a valid URL");
    return null;
  }
}

export function getCmsApiBaseUrl(): string | null {
  return getCmsConfig()?.apiUrl ?? null;
}

export function isCmsConfigured(): boolean {
  return getCmsConfig() !== null;
}

async function request(
  path: string,
  opts: { manualRedirect?: boolean } = {},
): Promise<Response | null> {
  const cfg = getCmsConfig();
  if (!cfg) return null;

  return fetch(
    `${cfg.apiUrl}/public/${encodeURIComponent(cfg.siteKey)}${path}`,
    {
      ...(opts.manualRedirect ? { redirect: "manual" as const } : {}),
      next: { revalidate: 60, tags: ["cms"] },
    },
  );
}

async function fetchData<T>(path: string): Promise<T | null> {
  const res = await request(path);
  if (!res) return null;
  if (!res.ok) {
    console.error("CMS fetch error:", { status: res.status, url: res.url, path });
    throw new CmsError(res.status, path);
  }
  return ((await res.json()) as { data: T }).data;
}

export async function getSite(): Promise<CmsSite | null> {
  return fetchData<CmsSite>("/site");
}

export async function listSlugs(): Promise<CmsSlugs> {
  const result = await fetchData<CmsSlugs>("/slugs");
  return result ?? { items: [], total: 0, truncated: false };
}

export async function listCategories(): Promise<
  (CmsTerm & { description: string | null; postCount: number })[]
> {
  const result = await fetchData<
    (CmsTerm & { description: string | null; postCount: number })[]
  >("/categories");
  return result ?? [];
}

export async function listTags(): Promise<(CmsTerm & { postCount: number })[]> {
  const result = await fetchData<(CmsTerm & { postCount: number })[]>("/tags");
  return result ?? [];
}

export async function listPosts(
  opts: { page?: number; limit?: number; category?: string; tag?: string } = {},
): Promise<CmsPostPage> {
  const q = new URLSearchParams();
  if (opts.page) q.set("page", String(opts.page));
  if (opts.limit) q.set("limit", String(opts.limit));
  if (opts.category) q.set("category", opts.category);
  if (opts.tag) q.set("tag", opts.tag);

  const result = await fetchData<CmsPostPage>(`/posts${q.size ? `?${q}` : ""}`);
  return (
    result ?? {
      items: [],
      page: opts.page ?? 1,
      limit: opts.limit ?? 9,
      total: 0,
      totalPages: 1,
    }
  );
}

/** null = not found (draft, unpublished, unknown, or CMS not configured). redirectTo = post was renamed. */
export async function getPost(
  slug: string,
): Promise<{ post: CmsPost } | { redirectTo: string } | null> {
  const path = `/posts/${encodeURIComponent(slug)}`;
  const res = await request(path, { manualRedirect: true });
  if (!res) return null;
  if (res.status === 301) {
    return {
      redirectTo: ((await res.json()) as { data: { slug: string } }).data.slug,
    };
  }
  if (res.status === 404) return null;
  if (!res.ok) throw new CmsError(res.status, path);
  return { post: ((await res.json()) as { data: CmsPost }).data };
}

export function parsePage(raw: string | undefined): number {
  const n = Number(raw ?? "1");
  return Number.isInteger(n) && n >= 1 ? n : 1;
}

export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
