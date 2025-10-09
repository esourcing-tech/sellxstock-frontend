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

export const metadata = {
  title: "SellXStock | Secure B2B Marketplace for Scrap & Excess Industrial Materials",
  description:
    "Buy and sell verified excess mechanical, electrical & plumbing (MEP) materials securely. Browse listings and send enquiries directly—no login needed for buyers. Seller anonymity ensured, managed by admin team.",
  keywords: [
    "scrap material marketplace",
    "excess industrial materials",
    "MEP surplus sales",
    "buy scrap online",
    "sell surplus industrial goods",
    "industrial scrap marketplace B2B",
    "mechanical electrical plumbing surplus",
    "excess inventory platform",
    "industrial surplus India",
    "anonymous seller platform"
  ],
  openGraph: {
    title: "SellXStock | Scrap & Industrial Surplus Marketplace",
    description:
      "Browse industrial scrap, surplus mechanical, electrical & plumbing materials. Send direct enquiries—no buyer registration required. Seller identity stays confidential.",
    url: "https://www.sellxstock.com",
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
          {/* Wrap page content in main with flex-1 */}
          <main className="flex-1 bg-white">
            {children}
          </main>
        </SearchProvider>
        <Footer />
      </body>
    </html>
  );
}
