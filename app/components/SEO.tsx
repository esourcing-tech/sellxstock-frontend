"use client";

import Head from "next/head";
import { seoConfig, generateComponentSeo, generateDynamicSeo, generateSeoData } from '@/lib/seo-config';
import type { SEOData } from "../../lib/seo-config";

interface SEOProps {
  page?: keyof typeof import("../../lib/seo-config").seoConfig.pages;
  dynamicType?: "slug" | "category" | "subcategory" | "product";
  dynamicArgs?: [string, string?];
  component?: keyof typeof import("../../lib/seo-config").seoConfig.components;
  componentArgs?: [string?, string?]; // ✅ tuple type for spread
  additionalTitle?: string;
  additionalDescription?: string;
}


/**
 * ✅ Reusable SEO Component
 * Automatically picks SEO based on:
 * - Static page (like home, about, contact)
 * - Dynamic route (slug/category/subcategory/product)
 * - Component SEO (like footer, enquireForm)
 */
const SEO: React.FC<SEOProps> = ({
  page,
  dynamicType,
  dynamicArgs,
  component,
  componentArgs,
  additionalTitle,
  additionalDescription,
}) => {
  let seoData: SEOData;

if (component) {
  const comp = seoConfig.components[component];

  if (typeof comp === "function") {
    // It's a function → spread args safely
    seoData = comp(...(componentArgs || []) as Parameters<typeof comp>);
  } else {
    // It's a static object → no args
    seoData = comp;
  }
}

 else if (dynamicType && dynamicArgs) {
    // Dynamic SEO
    seoData = generateDynamicSeo(dynamicType, ...dynamicArgs);
  } else if (page) {
    // Static page SEO
    seoData = generateSeoData(page, {
      title: additionalTitle,
      description: additionalDescription,
    });
  } else {
    // Default fallback
    seoData = {
      title: "SellxStock | Industrial Scrap Materials Marketplace",
      description:
        "Buy and sell industrial scrap materials (Mechanical, Electrical, Plumbing) on India's trusted B2B marketplace. Verified traders, secure transactions, and quality scrap.",
    };
  }

  const {
    title,
    description,
    keywords,
    openGraph,
    structuredData,
  } = seoData;

  return (
    <Head>
      {/* Basic SEO Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* Open Graph Meta Tags */}
      {openGraph && (
        <>
          <meta property="og:title" content={openGraph.title} />
          <meta property="og:description" content={openGraph.description} />
          {openGraph.url && <meta property="og:url" content={openGraph.url} />}
          {openGraph.type && <meta property="og:type" content={openGraph.type} />}
          {openGraph.images?.map((img, index) => (
            <meta key={index} property="og:image" content={img.url} />
          ))}
        </>
      )}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* Structured Data (JSON-LD) */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      )}
    </Head>
  );
};

export default SEO;
