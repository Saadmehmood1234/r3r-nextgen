import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";

const heading = localFont({
  src: [
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});
const body = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});
// Handwritten accent text ("Play Learn Grow", "Thoughtful Toys...")
const script = localFont({
  src: [
    { path: "./fonts/caveat-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/caveat-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-script",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#2f6b3a" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.short} | Sustainable Wooden Toys & Children's Furniture`,
    template: `%s | ${site.short}`,
  },
  description: site.description,
  icons: {
    icon: "/icon.png",
    // Optional: add these if the files exist
    // apple: "/apple-touch-icon.png",
  },
  keywords: [
    "wooden toys",
    "children's furniture",
    "sustainable toys",
    "OEM toys India",
    "white label toys",
    "toy manufacturer Greater Noida",
  ],
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    locale: "en_IN",
    images: ["/images/home/hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Greater Noida",
      addressCountry: "IN",
    },
  };
  
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${script.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}