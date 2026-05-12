import { BlogLanding } from "@/components/BlogLanding";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { filterBlogs, uniqueBlogCategories } from "@/lib/format";
import { getPublishedBlogs } from "@/lib/uplift";

export const revalidate = 300;

type BlogPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function readParam(params: Record<string, string | string[] | undefined> | undefined, key: string) {
  const value = params?.[key];
  return Array.isArray(value) ? value[0] : value;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const query = readParam(params, "q")?.trim();
  const selectedCategory = readParam(params, "category")?.trim();
  const result = await getPublishedBlogs(100);
  const categories = uniqueBlogCategories(result.blogs);
  const blogs = filterBlogs(result.blogs, query, selectedCategory);

  return (
    <>
      <Header />
      <BlogLanding
        blogs={blogs}
        allBlogsCount={result.blogs.length}
        categories={categories}
        query={query}
        selectedCategory={selectedCategory}
        error={result.error}
      />
      <Footer />
    </>
  );
}
