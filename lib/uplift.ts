const UPLIFT_API_BASE = "https://api.upliftai.co/api/public/v1";

type UpliftResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export type UpliftBlog = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  status: "PUBLISH" | "DRAFT" | string;
  publishDate?: string | null;
  publishTime?: string | null;
  featuredImage?: string | null;
  categories?: string[];
  tags?: string[];
  seoScore?: number;
  createdAt?: string;
  updatedAt?: string;
  authorName?: string | null;
  authorUrl?: string | null;
  freshness?: {
    lastUpdatedAt?: string;
    ageDays?: number;
    needsRefresh?: boolean;
    freshnessThresholdDays?: number;
  };
  meta?: {
    seoTitle?: string;
    seoDescription?: string;
    focusKeyword?: string;
    keywords?: string[];
    ogTitle?: string;
    ogDescription?: string;
    ogType?: string;
    ogUrl?: string;
    ogSiteName?: string;
    ogLocale?: string;
    articleAuthor?: string;
    articleSection?: string;
    articleTags?: string[];
  };
  analytics?: {
    contentQualityScore?: number;
    rankingPotential?: string;
    conversionPotential?: string;
    externalLinksCount?: number;
  };
  customFields?: {
    readingTime?: string;
    rating?: number;
    [key: string]: unknown;
  };
};

export type BlogPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

type BlogListData = {
  blogs: UpliftBlog[];
  pagination: BlogPagination;
};

type BlogDetailData = {
  blog: UpliftBlog;
};

export type BlogListResult = BlogListData & {
  error: string | null;
  status: number | null;
};

export type BlogDetailResult = {
  blog: UpliftBlog | null;
  error: string | null;
  status: number | null;
};

class UpliftApiError extends Error {
  status: number | null;

  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "UpliftApiError";
    this.status = status;
  }
}

function getToken() {
  return process.env.UPLIFT_API_TOKEN?.trim();
}

function getRevalidateSeconds() {
  const raw = Number(process.env.UPLIFT_REVALIDATE_SECONDS || 300);
  return Number.isFinite(raw) && raw > 0 ? raw : 300;
}

async function upliftFetch<T>(path: string, params?: Record<string, string | number>) {
  const token = getToken();
  if (!token) {
    throw new UpliftApiError("UPLIFT_API_TOKEN is not configured.", 500);
  }

  const url = new URL(`${UPLIFT_API_BASE}${path}`);
  Object.entries(params || {}).forEach(([key, value]) => {
    url.searchParams.set(key, String(value));
  });

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`
    },
    next: {
      revalidate: getRevalidateSeconds()
    }
  } as RequestInit & { next: { revalidate: number } });

  let payload: UpliftResponse<T>;
  try {
    payload = (await response.json()) as UpliftResponse<T>;
  } catch {
    throw new UpliftApiError("Uplift returned an unreadable response.", response.status);
  }

  if (!response.ok || !payload.success || !payload.data) {
    throw new UpliftApiError(payload.error || "Uplift blog request failed.", response.status);
  }

  return payload.data;
}

function normalizeError(error: unknown) {
  if (error instanceof UpliftApiError) {
    return {
      message: error.message,
      status: error.status
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      status: null
    };
  }

  return {
    message: "Unable to load blogs right now.",
    status: null
  };
}

export async function getPublishedBlogs(limit = 100): Promise<BlogListResult> {
  try {
    const data = await upliftFetch<BlogListData>("/blogs", {
      page: 1,
      limit,
      status: "PUBLISH"
    });

    return {
      ...data,
      error: null,
      status: null
    };
  } catch (error) {
    const normalized = normalizeError(error);

    return {
      blogs: [],
      pagination: {
        page: 1,
        limit,
        total: 0,
        totalPages: 0
      },
      error: normalized.message,
      status: normalized.status
    };
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogDetailResult> {
  try {
    const data = await upliftFetch<BlogDetailData>(`/blog/${encodeURIComponent(slug)}`);

    return {
      blog: data.blog,
      error: null,
      status: null
    };
  } catch (error) {
    const normalized = normalizeError(error);

    return {
      blog: null,
      error: normalized.message,
      status: normalized.status
    };
  }
}
