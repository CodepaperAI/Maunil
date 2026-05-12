import type { UpliftBlog } from "./uplift";
import { site } from "./site";

export function toPlainText(html = "") {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[LINK:\s*([^\]]+)\]/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeBlogHtml(html = "") {
  return html.replace(/\[LINK:\s*([^\]]+)\]/g, "$1");
}

export function formatBlogDate(date?: string | null, time?: string | null) {
  if (!date) return "Recently updated";

  const normalizedTime = time && /^\d{2}:\d{2}/.test(time) ? time : "00:00";
  const parsed = new Date(`${date}T${normalizedTime}:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat("en-CA", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(parsed);
}

export function getReadingTime(blog: UpliftBlog) {
  const configured = blog.customFields?.readingTime;
  if (typeof configured === "string" && configured.trim()) return configured;

  const words = toPlainText(blog.content || blog.excerpt).split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
}

export function getBlogImage(blog?: Pick<UpliftBlog, "featuredImage"> | null) {
  return blog?.featuredImage?.trim() || site.heroUrl;
}

export function getExcerpt(blog: UpliftBlog, maxLength = 170) {
  const text = blog.excerpt?.trim() || toPlainText(blog.content);
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}

export function uniqueBlogCategories(blogs: UpliftBlog[]) {
  return Array.from(
    new Set(
      blogs
        .flatMap((blog) => blog.categories || [])
        .map((category) => category.trim())
        .filter(Boolean)
    )
  ).sort((a, b) => a.localeCompare(b));
}

export function filterBlogs(blogs: UpliftBlog[], query?: string, category?: string) {
  const normalizedQuery = query?.trim().toLowerCase();
  const normalizedCategory = category?.trim().toLowerCase();

  return blogs.filter((blog) => {
    const matchesCategory =
      !normalizedCategory ||
      blog.categories?.some((item) => item.trim().toLowerCase() === normalizedCategory);

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      blog.title,
      blog.excerpt,
      blog.authorName,
      ...(blog.categories || []),
      ...(blog.tags || [])
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
