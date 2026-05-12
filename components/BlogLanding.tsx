import Image from "next/image";
import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import type { UpliftBlog } from "@/lib/uplift";
import { site } from "@/lib/site";
import { BlogCard } from "./BlogCard";

type BlogLandingProps = {
  blogs: UpliftBlog[];
  allBlogsCount: number;
  categories: string[];
  query?: string;
  selectedCategory?: string;
  error?: string | null;
};

function filterHref(category?: string, query?: string) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (category) params.set("category", category);
  const qs = params.toString();
  return qs ? `/blog?${qs}` : "/blog";
}

export function BlogLanding({
  blogs,
  allBlogsCount,
  categories,
  query,
  selectedCategory,
  error
}: BlogLandingProps) {
  const [featured, ...rest] = blogs;

  return (
    <>
      <section className="blog-hero">
        <Image
          src={site.heroUrl}
          alt="Brampton homes with Maunil Shah"
          fill
          priority
          sizes="100vw"
          className="blog-hero__image"
        />
        <div className="blog-hero__shade" />
        <div className="blog-hero__content">
          <p className="eyebrow">Maunil Shah Real Estate Insights</p>
          <h1>Brampton Real Estate Blog</h1>
          <p>
            Market guidance, buying strategy, selling prep, and practical local advice from a
            Brampton REALTOR focused on clear next steps.
          </p>
          <div className="blog-hero__actions">
            <a className="button button--gold" href="#latest">
              Read Latest
            </a>
            <a className="button button--light" href={site.contactUrl}>
              Ask Maunil
            </a>
          </div>
        </div>
      </section>

      <main id="latest" className="blog-shell">
        <section className="blog-toolbar" aria-labelledby="blog-toolbar-title">
          <div>
            <p className="eyebrow eyebrow--dark">Latest Articles</p>
            <h2 id="blog-toolbar-title">Real estate notes for Brampton and Peel</h2>
          </div>

          <form className="blog-search" action="/blog">
            {selectedCategory ? (
              <input type="hidden" name="category" value={selectedCategory} />
            ) : null}
            <label htmlFor="blog-search-input">Search articles</label>
            <div className="blog-search__field">
              <Search size={18} aria-hidden="true" />
              <input
                id="blog-search-input"
                name="q"
                type="search"
                placeholder="Search by topic"
                defaultValue={query || ""}
              />
              <button type="submit">Search</button>
            </div>
          </form>
        </section>

        <div className="category-row" aria-label="Blog categories">
          <SlidersHorizontal size={18} aria-hidden="true" />
          <Link className={!selectedCategory ? "category-chip active" : "category-chip"} href={filterHref(undefined, query)}>
            All
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              className={selectedCategory === category ? "category-chip active" : "category-chip"}
              href={filterHref(category, query)}
            >
              {category}
            </Link>
          ))}
        </div>

        {error ? (
          <section className="empty-state">
            <p className="eyebrow eyebrow--dark">Blog Feed</p>
            <h2>Articles are temporarily unavailable</h2>
            <p>{error}</p>
          </section>
        ) : null}

        {!error && blogs.length === 0 ? (
          <section className="empty-state">
            <p className="eyebrow eyebrow--dark">{allBlogsCount} Articles</p>
            <h2>No matching articles found</h2>
            <p>Try a broader topic or clear the category filter.</p>
            <Link className="button button--black" href="/blog">
              View All Articles
            </Link>
          </section>
        ) : null}

        {featured ? (
          <section className="featured-grid" aria-label="Featured blog article">
            <BlogCard blog={featured} featured />
            <aside className="market-note">
              <p className="eyebrow eyebrow--dark">Local Perspective</p>
              <h2>Make the market easier to read.</h2>
              <p>
                Use these articles as a starting point, then pair them with a focused property
                search, a home value check, or a quick conversation about timing.
              </p>
              <a className="button button--black" href={site.valuationUrl}>
                Check Home Value
              </a>
            </aside>
          </section>
        ) : null}

        {rest.length > 0 ? (
          <section className="blog-grid" aria-label="More blog articles">
            {rest.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </section>
        ) : null}
      </main>
    </>
  );
}
