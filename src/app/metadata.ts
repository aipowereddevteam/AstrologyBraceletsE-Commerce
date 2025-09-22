import type { Metadata } from "next";

const baseUrl =
  process.env.NODE_ENV === "production"
    ? "https://your-domain.com"
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Astrology Bracelets - Cosmic Energy Jewelry | Zodiac Bracelets",
    template: "%s | Astrology Bracelets",
  },
  description:
    "Discover handcrafted astrology bracelets infused with cosmic energy. Shop by zodiac sign and find your perfect spiritual jewelry companion. Free shipping worldwide.",
  keywords: [
    "astrology bracelets",
    "zodiac jewelry",
    "spiritual bracelets",
    "cosmic energy jewelry",
    "horoscope bracelets",
    "birthstone bracelets",
    "chakra bracelets",
    "gemstone jewelry",
  ],
  authors: [{ name: "Astrology Bracelets Store" }],
  creator: "Astrology Bracelets",
  publisher: "Astrology Bracelets",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    title: "Astrology Bracelets - Cosmic Energy Jewelry",
    description:
      "Discover handcrafted astrology bracelets infused with cosmic energy.",
    siteName: "Astrology Bracelets",
  },
  twitter: {
    card: "summary_large_image",
    title: "Astrology Bracelets - Cosmic Energy Jewelry",
    description:
      "Discover handcrafted astrology bracelets infused with cosmic energy.",
  },
  category: "E-commerce",
};
