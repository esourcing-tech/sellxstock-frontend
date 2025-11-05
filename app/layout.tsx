import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { SearchProvider } from "./components/context/SearchContext";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";

// ✅ Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ SEO + Verification Metadata
export const metadata: Metadata = {
  title: "SellXStock | B2B Scrap Marketplace",
  description:
    "Browse verified construction, electrical, mechanical & plumbing (MEP) scrap materials. Send direct enquiries to sellers—no login required. Admin manages all listings securely.",
  verification: {
    google: "VBx5txdKt_q1KdkrgUILa-PeucWo5Dyhj1jZ81ORIRA", // ✅ Google site verification tag
  },
  keywords: [
    "B2B scrap marketplace",
    "construction scrap",
    "electrical surplus",
    "mechanical surplus",
    "plumbing MEP materials",
    "industrial scrap India",
    "buy scrap online",
    "sell excess industrial materials",
    "MEP scrap trading",
    "anonymous sellers platform"
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
  metadataBase: new URL("https://www.sellxstock.com"), // ✅ canonical base URL
  alternates: {
    canonical: "https://www.sellxstock.com",
  },
  openGraph: {
    title: "SellXStock | B2B Scrap Marketplace",
    description:
      "India’s trusted B2B platform to buy and sell construction, electrical, mechanical, and plumbing (MEP) scrap materials securely.",
    siteName: "SellXStock",
    url: "https://www.sellxstock.com",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "SellXStock - Industrial Scrap Marketplace",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@SellXStock",
    title: "SellXStock | B2B Scrap Marketplace",
    description:
      "Browse MEP, construction, and industrial scrap materials. Send enquiries without login — trusted by verified sellers.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>

        {/* ✅ Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-1KQLHV9K0Y"></script>
        <script
          id="google-analytics"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-1KQLHV9K0Y');
            `,
          }}
        />

        {/* ✅ Google Site Verification (duplicate safe) */}
        <meta
          name="google-site-verification"
          content="VBx5txdKt_q1KdkrgUILa-PeucWo5Dyhj1jZ81ORIRA"
        />

      </head>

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
