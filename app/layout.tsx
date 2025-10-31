
import "./globals.css";
import { usePathname } from "next/navigation";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";
import { Geist, Geist_Mono } from "next/font/google";
import Head from "next/head";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // ✅ Define SEO data for specific pages
  const seoData: Record<
    string,
    { title: string; description: string; canonical: string }
  > = {
    "/privacy-policy": {
      title: "Privacy Policy | SellXStock",
      description:
        "Read how SellXStock ensures your data privacy, security, and transparency while trading industrial scrap online.",
      canonical: "https://www.sellxstock.com/privacy-policy",
    },
    "/terms-and-conditions": {
      title: "Terms and Conditions | SellXStock",
      description:
        "Read the terms of use for accessing and trading on SellXStock — India’s trusted B2B marketplace for industrial scrap.",
      canonical: "https://www.sellxstock.com/terms-and-conditions",
    },
    "/contact": {
      title: "Contact Us | SellXStock",
      description:
        "Reach out to SellXStock for inquiries about scrap trading, listings, or partnerships. Available 7 days a week.",
      canonical: "https://www.sellxstock.com/contact",
    },
    "/about": {
      title: "About | SellXStock - India's Trusted B2B Scrap Marketplace",
      description:
        "Learn more about SellXStock — India’s most secure B2B marketplace for buying and selling construction, electrical, and industrial scrap materials.",
      canonical: "https://www.sellxstock.com/about",
    },
  };

  // ✅ Default global SEO
  const defaultSEO = {
    title: "SellXStock | B2B Scrap Marketplace",
    description:
      "Browse verified construction, electrical, mechanical & plumbing (MEP) scrap materials. Send direct enquiries to sellers — no login required.",
    canonical: "https://www.sellxstock.com",
  };

  // ✅ Select SEO data based on current route
  const currentSEO = seoData[pathname] || defaultSEO;

  return (
    <html lang="en">
      <Head>
        {/* ✅ Dynamic SEO tags */}
        <title>{currentSEO.title}</title>
        <meta name="description" content={currentSEO.description} />
        <link rel="canonical" href={currentSEO.canonical} />

        {/* ✅ Extra SEO setup */}
        <meta name="robots" content="index, follow" />
        <meta name="keywords" content="B2B scrap marketplace, industrial scrap, construction scrap, plumbing scrap, electrical materials, SellXStock, buy scrap online, India scrap market" />
        <meta name="author" content="SellXStock Team" />
        <meta property="og:title" content={currentSEO.title} />
        <meta property="og:description" content={currentSEO.description} />
        <meta property="og:url" content={currentSEO.canonical} />
        <meta property="og:image" content="https://www.sellxstock.com/logo.png" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={currentSEO.title} />
        <meta name="twitter:description" content={currentSEO.description} />
        <meta name="twitter:image" content="https://www.sellxstock.com/logo.png" />
        <meta name="google-site-verification" content="VBx5txdKt_q1KdkrgUILa-PeucWo5Dyhj1jZ81ORIRA" />
      </Head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <Toaster />
        <Navbar />
        <main className="flex-1 bg-white">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
