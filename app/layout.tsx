import type { Metadata } from "next";
import { Bodoni_Moda, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap"
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bodoni",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Brampton Real Estate Blog | Maunil Shah",
    template: "%s | Maunil Shah"
  },
  description:
    "Brampton real estate articles, buyer advice, seller guidance, and market notes from Maunil Shah.",
  openGraph: {
    title: "Brampton Real Estate Blog | Maunil Shah",
    description:
      "Brampton real estate articles, buyer advice, seller guidance, and market notes from Maunil Shah.",
    url: "/blog",
    siteName: site.legalName,
    images: [
      {
        url: site.heroUrl,
        width: 1200,
        height: 630,
        alt: "Maunil Shah Brampton real estate"
      }
    ],
    locale: "en_CA",
    type: "website"
  },
  alternates: {
    canonical: "/blog"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${playfair.variable} ${bodoni.variable}`}>
        {children}
      </body>
    </html>
  );
}
