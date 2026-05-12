import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="article-unavailable">
        <p className="eyebrow eyebrow--dark">404</p>
        <h1>Article not found</h1>
        <p>The article may have moved or is no longer published.</p>
        <Link className="button button--black" href="/blog">
          Back to Blog
        </Link>
      </main>
      <Footer />
    </>
  );
}
