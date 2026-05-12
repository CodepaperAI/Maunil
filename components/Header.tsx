import Image from "next/image";
import Link from "next/link";
import { Mail, Menu, Phone } from "lucide-react";
import { site, telHref } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href={site.homeUrl} aria-label={`${site.name} home`}>
          <Image
            src={site.logoUrl}
            alt={site.brokerage}
            width={156}
            height={60}
            className="site-header__logo"
            priority
          />
          <span className="site-header__identity">
            <span>{site.name}</span>
            <small>{site.title}</small>
          </span>
        </a>

        <nav className="site-header__nav" aria-label="Primary navigation">
          <a href={site.homeUrl}>Home</a>
          <a href={site.listingsUrl}>Listings</a>
          <Link href="/blog">Blog</Link>
          <a href={site.contactUrl}>Contact</a>
        </nav>

        <div className="site-header__actions">
          <a className="site-header__icon-link" href={site.contactUrl} aria-label="Email Maunil Shah">
            <Mail size={18} aria-hidden="true" />
          </a>
          <a className="site-header__phone" href={telHref(site.phone)}>
            <Phone size={17} aria-hidden="true" />
            <span>{site.phone}</span>
          </a>
          <details className="site-header__mobile-nav">
            <summary aria-label="Open navigation">
              <Menu size={21} aria-hidden="true" />
            </summary>
            <div className="site-header__mobile-panel">
              <a href={site.homeUrl}>Home</a>
              <a href={site.listingsUrl}>Listings</a>
              <Link href="/blog">Blog</Link>
              <a href={site.contactUrl}>Contact</a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
