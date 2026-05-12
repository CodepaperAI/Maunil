import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import type { UpliftBlog } from "@/lib/uplift";
import { formatBlogDate, getBlogImage, getExcerpt, getReadingTime } from "@/lib/format";

type BlogCardProps = {
  blog: UpliftBlog;
  featured?: boolean;
};

export function BlogCard({ blog, featured = false }: BlogCardProps) {
  const cover = getBlogImage(blog);
  const href = `/blog/${blog.slug}`;
  const leadCategory = blog.categories?.[0];

  return (
    <article className={featured ? "blog-card blog-card--featured" : "blog-card"}>
      <Link className="blog-card__media" href={href} aria-label={`Read ${blog.title}`}>
        <Image
          src={cover}
          alt={blog.title}
          fill
          sizes={featured ? "(max-width: 900px) 100vw, 54vw" : "(max-width: 900px) 100vw, 33vw"}
          className="blog-card__image"
        />
      </Link>

      <div className="blog-card__body">
        <div className="blog-card__meta">
          {leadCategory ? <span>{leadCategory}</span> : null}
          <span>
            <CalendarDays size={15} aria-hidden="true" />
            {formatBlogDate(blog.publishDate, blog.publishTime)}
          </span>
          <span>
            <Clock size={15} aria-hidden="true" />
            {getReadingTime(blog)}
          </span>
        </div>

        <h2 className="blog-card__title">
          <Link href={href}>{blog.title}</Link>
        </h2>
        <p>{getExcerpt(blog, featured ? 230 : 150)}</p>

        <Link className="blog-card__link" href={href}>
          Read Article
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
