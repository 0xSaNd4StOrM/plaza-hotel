import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Navbar from "@/components/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";
import StructuredData from "@/components/StructuredData";
import { siteUrl } from "@/lib/content/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const title = "Skyline Pyramids & GEM View | Boutique Hotel Near the Pyramids of Giza";
const description =
  "A boutique hotel in Al Haram, Giza, footsteps from the Pyramids of Giza and the Grand Egyptian Museum. Rooms with direct views, rose-petal turndowns, and breakfast served with the Giza Plateau on the horizon.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "hotel near the Pyramids of Giza",
    "hotel near Grand Egyptian Museum",
    "Al Haram hotel",
    "Giza Pyramids view hotel",
    "boutique hotel Giza",
  ],
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Skyline Pyramids & GEM View",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#241c15",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased scroll-pt-20`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <StructuredData />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-espresso"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
