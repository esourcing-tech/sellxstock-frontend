"use client";

import Head from "next/head";
import { defaultOpenGraph, defaultStructuredData } from "@/lib/seo-config";

interface SeoHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    url?: string;
    type?: string;
    images?: { url: string; width?: number; height?: number; alt?: string }[];
  };
  structuredData?: Record<string, unknown>;
}

export default function SeoHead({
  title = "SellxStock | Industrial Scrap Marketplace",
  description = "Buy & sell high-quality mechanical, electrical & plumbing scrap materials in India.",
  keywords = "industrial scrap, sellxstock, mechanical scrap, electrical scrap, plumbing scrap, MEP marketplace",
  canonical = "https://www.sellxstock.com",
  openGraph = defaultOpenGraph,
  structuredData = defaultStructuredData,
}: SeoHeadProps) {
  const ogImage =
    openGraph.images?.[0]?.url ||
    "https://www.sellxstock.com/og-image.png"; // ⭐ DEFAULT OG IMAGE

  return (
    <Head>
      {/* BASIC SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* CANONICAL */}
      <link rel="canonical" href={canonical} />

      {/* OPEN GRAPH */}
      <meta property="og:type" content={openGraph.type || "website"} />
      <meta property="og:site_name" content="SellXStock" /> {/* ⭐ REQUIRED */}
      <meta property="og:title" content={openGraph.title || title} />
      <meta property="og:description" content={openGraph.description || description} />
      <meta property="og:url" content={openGraph.url || canonical} />
      <meta property="og:image" content={ogImage} />

      {openGraph.images &&
        openGraph.images.map((img, i) => (
          <meta key={i} property="og:image" content={img.url} />
        ))}

      {/* TWITTER OG */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={openGraph.title || title} /> {/* ⭐ REQUIRED */}
      <meta name="twitter:description" content={openGraph.description || description} /> {/* ⭐ REQUIRED */}
      <meta name="twitter:image" content={ogImage} /> {/* ⭐ REQUIRED */}

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  );
}
