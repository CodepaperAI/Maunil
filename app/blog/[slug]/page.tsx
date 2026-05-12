import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, Home, MapPin, UserRound } from "lucide-react";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  formatBlogDate,
  getBlogImage,
  getExcerpt,
  getReadingTime,
  normalizeBlogHtml,
  toPlainText
} from "@/lib/format";
import { site, telHref } from "@/lib/site";
import { getBlogBySlug } from "@/lib/uplift";

export const revalidate = 300;

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getBlogBySlug(slug);

  if (!result.blog) {
    return {
      title: "Blog Article",
      robots: {
        index: false,
        follow: false
      }
    };
  }

  const blog = result.blog;
  const description = blog.meta?.seoDescription || blog.excerpt || toPlainText(blog.content).slice(0, 160);
  const image = getBlogImage(blog);

  return {
    title: blog.meta?.seoTitle || blog.title,
    description,
    keywords: blog.meta?.keywords,
    alternates: {
      canonical: `/blog/${blog.slug}`
    },
    openGraph: {
      title: blog.meta?.ogTitle || blog.title,
      description: blog.meta?.ogDescription || description,
      url: `/blog/${blog.slug}`,
      siteName: blog.meta?.ogSiteName || site.legalName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: blog.title
        }
      ],
      locale: blog.meta?.ogLocale || "en_CA",
      type: "article",
      publishedTime: blog.publishDate || undefined,
      authors: [blog.authorName || site.name],
      tags: blog.tags
    }
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const result = await getBlogBySlug(slug);

  if (!result.blog && result.status === 404) {
    notFound();
  }

  if (!result.blog) {
    return (
      <>
        <Header />
        <main className="article-unavailable">
          <p className="eyebrow eyebrow--dark">Blog Article</p>
          <h1>Article temporarily unavailable</h1>
          <p>{result.error || "This article could not be loaded right now."}</p>
          <Link className="button button--black" href="/blog">
            Back to Blog
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const blog = result.blog;
  const cover = getBlogImage(blog);

  return (
    <>
      <ArticleJsonLd blog={blog} />
      <Header />

      <article>
        <section className="article-hero">
          <Image
            src={cover}
            alt={blog.title}
            fill
            priority
            sizes="100vw"
            className="article-hero__image"
          />
          <div className="article-hero__shade" />
          <div className="article-hero__content">
            <Link className="back-link" href="/blog">
              <ArrowLeft size={18} aria-hidden="true" />
              Back to Blog
            </Link>
            <div className="article-hero__meta">
              {blog.categories?.[0] ? <span>{blog.categories[0]}</span> : null}
              <span>
                <CalendarDays size={16} aria-hidden="true" />
                {formatBlogDate(blog.publishDate, blog.publishTime)}
              </span>
              <span>
                <Clock size={16} aria-hidden="true" />
                {getReadingTime(blog)}
              </span>
            </div>
            <h1>{blog.title}</h1>
            <p>{getExcerpt(blog, 220)}</p>
          </div>
        </section>

        <main className="article-shell">
          <div className="article-main">
            <div
              className="article-body"
              dangerouslySetInnerHTML={{ __html: normalizeBlogHtml(blog.content) }}
            />
          </div>

          <aside className="article-sidebar" aria-label="Article sidebar">
            <section className="author-panel">
              <Image
                src={site.agentPhotoUrl}
                alt={blog.authorName || site.name}
                width={88}
                height={88}
                className="author-panel__image"
              />
              <p className="eyebrow eyebrow--dark">Author</p>
              <h2>{blog.authorName || site.name}</h2>
              <p>{site.title}</p>
              <a className="button button--black" href={telHref(site.phone)}>
                Call {site.phone}
              </a>
            </section>

            <section className="article-cta">
              <Home size={24} aria-hidden="true" />
              <h2>Planning a move in Brampton?</h2>
              <p>Get a sharper read on your property, timeline, or next offer.</p>
              <a className="button button--gold" href={site.contactUrl}>
                Talk to Maunil
              </a>
            </section>

            <section className="article-details">
              <h2>Local Office</h2>
              <p>
                <MapPin size={17} aria-hidden="true" />
                {site.address}
              </p>
              <p>
                <UserRound size={17} aria-hidden="true" />
                {site.brokerage}
              </p>
            </section>
          </aside>
        </main>
      </article>

      <Footer />
    </>
  );
}
