import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeProvider";
import AppWrapper from "@/components/AppWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Fix metadataBase warning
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
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    title: "Astrology Bracelets - Cosmic Energy Jewelry",
    description:
      "Discover handcrafted astrology bracelets infused with cosmic energy. Shop by zodiac sign and find your perfect spiritual jewelry companion.",
    siteName: "Astrology Bracelets",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Astrology Bracelets - Cosmic Energy Jewelry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Astrology Bracelets - Cosmic Energy Jewelry",
    description:
      "Discover handcrafted astrology bracelets infused with cosmic energy.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: baseUrl,
  },
  category: "E-commerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ea580c" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <AppWrapper>{children}</AppWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
