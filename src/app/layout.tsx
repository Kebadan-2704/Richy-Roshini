import type { Metadata, Viewport } from "next";
import "./globals.css";
import { weddingData } from "@/config/weddingData";

export const viewport: Viewport = {
  themeColor: weddingData.seo.themeColor,
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(weddingData.seo.url),
  title: weddingData.seo.title,
  description: weddingData.seo.description,
  applicationName: "Richy & Roshini Wedding Invitation",
  authors: [{ name: "Richy & Roshini" }],
  keywords: [
    "Richy John Samuel",
    "Dr Roshini",
    "Wedding Invitation",
    "TKV Palani Mahal",
    "Coimbatore Wedding",
    "28 January 2027",
    "Christian Wedding Tamil Nadu",
  ],
  openGraph: {
    title: "Richy John Samuel & Dr Roshini — Wedding Invitation",
    description:
      "With praise and thanksgiving to God, you are cordially invited to celebrate the holy matrimony of Richy John Samuel & Dr Roshini on Thursday, 28 January 2027 at TKV Palani Mahal, Coimbatore.",
    url: weddingData.seo.url,
    siteName: weddingData.seo.siteName,
    images: [
      {
        url: weddingData.seo.ogImage,
        width: 1200,
        height: 801,
        alt: "Richy & Roshini Wedding Invitation",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: weddingData.seo.title,
    description: weddingData.seo.description,
    images: [weddingData.seo.ogImage],
  },
  icons: {
    icon: [
      { url: "/icon-couple.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/icon-couple.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap"
        />
      </head>
      <body className="antialiased bg-pearl text-lilac-900 selection:bg-lilac-300 selection:text-lilac-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
