
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { SearchProvider } from "./components/context/SearchContext";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "SellXStock | B2B Scrap Marketplace",
  description:
    "Browse verified construction scraps, electrical, mechanical & plumbing (MEP) materials. Send direct enquiries to sellers—no buyer login required. Seller identity stays anonymous and admin manages all listings.",
  keywords: [
    "B2B scrap marketplace",
    "construction scrap",
    "electrical surplus",
    "mechanical surplus",
    "plumbing MEP materials",
    "industrial scrap India",
    "buy scrap online",
    "excess industrial materials",
    "anonymous sellers",
    "industrial surplus platform"
  ],
  robots: "index, follow",
  metadataBase: new URL("https://www.sellxstock.com"), // canonical base
  openGraph: {
    title: "SellXStock | B2B Scrap Marketplace",
    description:
      "Explore construction, electrical, mechanical, and plumbing (MEP) scrap materials. Send direct enquiries without logging in. Seller identities remain anonymous and managed by admin.",
    siteName: "SellXStock",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "SellXStock Logo"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    site: "@SellXStock",
    title: "SellXStock | B2B Scrap Marketplace",
    description:
      "Browse construction, electrical, mechanical & plumbing (MEP) scrap materials. Send direct enquiries without logging in. Seller identity remains anonymous.",
    images: ["/logo.png"]
  }
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <Toaster />
        <SearchProvider>
          <Navbar />
          <main className="flex-1 bg-white">{children}</main>
        </SearchProvider>
        <Footer />
      </body>
    </html>
  );
}
