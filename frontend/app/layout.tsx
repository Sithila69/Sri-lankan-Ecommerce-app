import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/components/providers/QueryProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kadey.lk - Sri Lankan E-Commerce Marketplace",
    template: "%s | Kadey.lk",
  },
  description:
    "Discover authentic Sri Lankan products and services. Shop local crafts, food, clothing, and book services from trusted sellers across Sri Lanka.",
  keywords: [
    "Sri Lanka",
    "e-commerce",
    "marketplace",
    "local products",
    "handicrafts",
    "services",
    "online shopping",
    "Kadey.lk",
  ],
  authors: [{ name: "Kadey.lk" }],
  creator: "Kadey.lk",
  publisher: "Kadey.lk",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kadey.lk"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "/",
    title: "Kadey.lk - Sri Lankan E-Commerce Marketplace",
    description:
      "Discover authentic Sri Lankan products and services. Shop local crafts, food, clothing, and book services from trusted sellers.",
    siteName: "Kadey.lk",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kadey.lk - Sri Lankan E-Commerce Marketplace",
    description:
      "Discover authentic Sri Lankan products and services. Shop local crafts, food, clothing, and book services.",
  },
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
  icons: {
    icon: "./favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
