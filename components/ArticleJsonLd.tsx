import type { UpliftBlog } from "@/lib/uplift";
import { getBlogImage, toPlainText } from "@/lib/format";
import { site } from "@/lib/site";

type ArticleJsonLdProps = {
  blog: UpliftBlog;
};

export function ArticleJsonLd({ blog }: ArticleJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.meta?.seoTitle || blog.title,
    description: blog.meta?.seoDescription || blog.excerpt || toPlainText(blog.content).slice(0, 160),
    image: [getBlogImage(blog)],
    datePublished: blog.publishDate,
    dateModified: blog.freshness?.lastUpdatedAt || blog.updatedAt || blog.publishDate,
    author: {
      "@type": "Person",
      name: blog.authorName || site.name,
      url: blog.authorUrl || site.homeUrl
    },
    publisher: {
      "@type": "Organization",
      name: site.legalName,
      logo: {
        "@type": "ImageObject",
        url: site.logoUrl
      }
    },
    mainEntityOfPage: `${site.url}/blog/${blog.slug}`
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
