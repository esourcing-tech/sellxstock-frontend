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

  // 🔥 Ahrefs Fix: Default canonical MUST be the final resolved domain (no www)
  canonical = "https://sellxstock.com",

  openGraph = defaultOpenGraph,
  structuredData = defaultStructuredData,
}: SeoHeadProps) {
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
      <meta property="og:title" content={openGraph.title || title} />
      <meta property="og:description" content={openGraph.description || description} />
      <meta property="og:url" content={openGraph.url || canonical} />

      {/* OG images */}
      {openGraph.images?.map((img, i) => (
        <meta key={i} property="og:image" content={img.url} />
      ))}

      {/* TWITTER */}
      <meta name="twitter:card" content="summary_large_image" />

      {/* STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  );
}
