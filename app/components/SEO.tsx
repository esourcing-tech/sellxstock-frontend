"use client";
import React from "react";
import Head from "next/head";
import seoConfig, { generateSeoData } from "../../lib/seo-config";

interface SEOProps {
  page: keyof typeof seoConfig.pages;
  additionalTitle?: string;
  customDescription?: string;
  customKeywords?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

const SEO: React.FC<SEOProps> = ({
  page,
  additionalTitle,
  customDescription,
  customKeywords,
  canonicalUrl,
  noIndex = false,
}) => {
  const config = generateSeoData(page, {
    title: additionalTitle,
    description: customDescription,
    keywords: customKeywords,
  });

  const fullTitle = additionalTitle
    ? `${config.title} - ${additionalTitle}`
    : config.title;

  const currentUrl =
    canonicalUrl ||
    `${seoConfig.defaults.siteUrl}/${page === "home" ? "" : page}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={config.description} />
      <meta name="keywords" content={config.keywords} />
      <meta name="author" content={seoConfig.defaults.author} />
      <meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow"} />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={config.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:image" content={seoConfig.defaults.image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={config.description} />
      <meta name="twitter:image" content={seoConfig.defaults.image} />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(config.structuredData || {}),
        }}
      />
    </Head>
  );
};

export default SEO;
