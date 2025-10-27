"use client";

import Head from "next/head";
import { seoConfig, generateComponentSeo, generateDynamicSeo, generateSeoData } from '@/lib/seo-config';
import type { SEOData } from "../../lib/seo-config";

interface SEOProps {
  page?: keyof typeof import("../../lib/seo-config").seoConfig.pages;
  dynamicType?: "slug" | "category" | "subcategory" | "product";
  dynamicArgs?: [string, string?] ;
  component?: keyof typeof import("../../lib/seo-config").seoConfig.components;
  componentArgs?: [string?, string?];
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

  // ✅ Component SEO (Fixed logic)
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
  // ✅ Dynamic SEO
  else if (dynamicType && dynamicArgs) {
    seoData = generateDynamicSeo(dynamicType, ...dynamicArgs);
  } 
  // ✅ Static page SEO
  else if (page) {
    seoData = generateSeoData(page, {
      title: additionalTitle,
      description: additionalDescription,
    });
  } 
  // ✅ Default fallback
  else {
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

  // ✅ Default Open Graph values
  const ogTitle = openGraph?.title || title;
  const ogDescription = openGraph?.description || description;
  const ogImages = openGraph?.images || [{ 
    url: "https://www.sellxstock.com/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "SellxStock - Industrial Scrap Materials Marketplace"
  }];

  return (
    <Head>
      {/* ✅ Basic SEO Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* ✅ Open Graph Meta Tags */}
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:type" content={openGraph?.type || "website"} />
      <meta property="og:site_name" content="SellxStock - Industrial Scrap Materials Marketplace" />
      
      {openGraph?.url && <meta property="og:url" content={openGraph.url} />}
      
      {/* ✅ Open Graph Images */}
      {ogImages.map((img, index) => (
        <meta key={index} property="og:image" content={img.url} />
      ))}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImages[0]?.alt || "SellxStock - Industrial Scrap Materials Marketplace"} />

      {/* ✅ Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImages[0]?.url} />

      {/* ✅ Additional Meta Tags */}
      <meta name="author" content="SellxStock Team" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      
      {/* ✅ Canonical URL */}
      {openGraph?.url && <link rel="canonical" href={openGraph.url} />}

      {/* ✅ Structured Data (JSON-LD) */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      )}

      {/* ✅ Default Structured Data for Organization */}
      {!structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "SellxStock",
              url: "https://www.sellxstock.com",
              logo: "https://www.sellxstock.com/logo.png",
              description: "India's leading B2B platform for buying and selling industrial scrap materials including mechanical, electrical, and plumbing components.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "India",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-7021980864",
                contactType: "Customer service",
                email: "stocksell2025@gmail.com",
                areaServed: "IN",
                availableLanguage: ["en", "hi"],
              },
            }),
          }}
        />
      )}
    </Head>
  );
};

export default SEO;