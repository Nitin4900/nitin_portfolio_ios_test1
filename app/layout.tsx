import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://nitin4900.github.io/nitin_portfolio_ios_test1/";

export const metadata: Metadata = {
  title: "Nitin Kandula | Analytics, AI & Data",
  description: "The iPhone-first portfolio of Nitin Kandula, an analytics and AI practitioner building clear data systems and useful predictions.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Nitin Kandula | Analytics, AI & Data",
    description: "Data that moves decisions.",
    url: siteUrl,
    siteName: "Nitin Kandula Portfolio",
    type: "website",
    images: [{ url: "og.png", width: 1200, height: 630, alt: "Nitin Kandula analytics, AI, and data portfolio" }],
  },
  twitter: { card: "summary_large_image", title: "Nitin Kandula | Analytics, AI & Data", description: "Data that moves decisions.", images: ["og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
