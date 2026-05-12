import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { site, telHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Image
            src={site.agentPhotoUrl}
            alt={site.name}
            width={76}
            height={76}
            className="site-footer__portrait"
          />
          <div>
            <p className="site-footer__name">{site.name}</p>
            <p>{site.brokerage}</p>
          </div>
        </div>

        <div className="site-footer__contact">
          <a href={telHref(site.phone)}>
            <Phone size={17} aria-hidden="true" />
            {site.phone}
          </a>
          <span>
            <MapPin size={17} aria-hidden="true" />
            {site.address}
          </span>
        </div>

        <div className="site-footer__links">
          <a href={site.homeUrl}>Main Site</a>
          <a href={site.valuationUrl}>Home Valuation</a>
          <a href={site.contactUrl}>Email Me</a>
        </div>
      </div>
    </footer>
  );
}
