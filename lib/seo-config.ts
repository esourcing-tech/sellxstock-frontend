// lib/seo-config.ts
export interface AdditionalSEOData {
  title?: string;
  description?: string;
  keywords?: string;
  openGraph?: string;
  structuredData?: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  openGraph?: string;
  structuredData?: string;
}

interface PageSEOConfig {
  [key: string]: SEOData;
}

// Main SEO configuration
export const seoConfig = {
  defaults: {
    title: "SellxStock | Buy & Sell Industrial Scrap Materials Online - MEP Marketplace",
    description: "India's leading B2B platform for mechanical, electrical, and plumbing scrap materials. Connect with verified buyers & sellers of industrial scrap. Quality assured materials with secure transactions.",
    keywords: "industrial scrap materials, buy scrap mechanical, sell electrical scrap, plumbing materials scrap, MEP scrap marketplace, industrial waste recycling, scrap buyers India, scrap sellers platform, mechanical scrap, electrical scrap, plumbing scrap, industrial materials marketplace",
    author: "SellxStock Team",
    siteUrl: "https://www.sellxstock.com",
    image: "https://www.sellxstock.com/og-image.jpg",
    twitterHandle: "@sellxstock",
    locale: "en_IN",
    type: "website",
    openGraph: {
      type: "website",
      siteName: "SellxStock - Industrial Scrap Materials Marketplace",
      title: "SellxStock | Industrial Scrap Materials B2B Marketplace",
      description: "Connect with verified buyers & sellers of mechanical, electrical, and plumbing scrap materials. India's trusted industrial scrap marketplace.",
      images: [
        {
          url: "https://www.sellxstock.com/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "SellxStock - Industrial Scrap Materials Marketplace",
        },
      ],
    },
    structuredData: {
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
      sameAs: [
        "https://www.linkedin.com/company/sellxstock",
        "https://twitter.com/sellxstock",
        "https://www.facebook.com/sellxstock",
      ],
    },
  },

  pages: {
    home: {
      title: "SellxStock | Buy & Sell Industrial Scrap Materials - MEP Marketplace India",
      description: "India's #1 B2B platform for mechanical, electrical & plumbing scrap materials. 5000+ verified buyers & sellers. Quality industrial scrap with secure payment options. Enquire now!",
      keywords: "industrial scrap marketplace, buy scrap materials online, sell industrial waste, MEP materials India, mechanical scrap buyers, electrical scrap sellers, plumbing materials marketplace, industrial recycling platform",
    },
    about: {
      title: "About SellxStock | Industrial Scrap Materials Marketplace",
      description: "Learn about SellxStock - India's fastest growing industrial scrap materials platform. Our mission to transform MEP scrap trading with technology, transparency & trust since 2024.",
      keywords: "about SellxStock, industrial scrap company, MEP marketplace story, scrap trading platform, our mission, industrial recycling initiative, trusted scrap marketplace",
    },
    contact: {
      title: "Contact SellxStock | Industrial Scrap Materials Support & Sales Team",
      description: "Get in touch with SellxStock for industrial scrap material enquiries, technical support, or partnership opportunities. Call +91-XXXXXXXXXX or email stocksell2025@gmail.com",
      keywords: "contact SellxStock, industrial scrap support, MEP materials helpline, scrap trading contact, customer care, sales enquiry, technical support scrap materials",
    },
    terms: {
      title: "Terms & Conditions | SellxStock Industrial Scrap Materials Platform",
      description: "Read SellxStock terms and conditions for industrial scrap material trading. User agreements, transaction policies, and platform rules for buyers and sellers.",
      keywords: "SellxStock terms conditions, industrial scrap platform rules, MEP marketplace terms, buyer seller agreement, scrap trading policies, user terms conditions",
    },
    privacy: {
      title: "Privacy Policy | SellxStock - Industrial Scrap Materials Data Protection",
      description: "SellxStock privacy policy for industrial scrap materials platform. Learn how we protect your business data, secure transactions, and ensure confidentiality in MEP scrap trading.",
      keywords: "SellxStock privacy policy, industrial data protection, scrap trading security, MEP marketplace privacy, business data security, confidentiality industrial scrap",
    },
    enquire: {
      title: "Enquire Now | Buy/Sell Industrial Scrap Materials - SellxStock Form",
      description: "Submit your enquiry to buy or sell mechanical, electrical & plumbing scrap materials on SellxStock. Get instant quotes from verified industrial scrap buyers & sellers. Quick response!",
      keywords: "scrap materials enquiry form, buy industrial scrap, sell MEP materials, scrap quotation request, industrial waste enquiry, mechanical scrap buyers, electrical scrap sellers, plumbing materials quote",
    },
    form: {
      title: "Enquire Form | Buy/Sell Industrial Scrap Materials - SellxStock",
      description: "Submit your enquiry form to buy or sell mechanical, electrical & plumbing scrap materials. Get competitive quotes from verified industrial scrap traders across India.",
      keywords: "scrap materials enquiry form, industrial scrap quotation, MEP materials form, buy scrap online, sell industrial waste, scrap trading form",
    },
  } as PageSEOConfig,
};

// Function to generate page-specific SEO data
export const generateSeoData = (
  page: keyof typeof seoConfig.pages,
  additionalData: AdditionalSEOData = {}
): SEOData => {
  const pageConfig = seoConfig.pages[page] || seoConfig.defaults;

  return {
    title: additionalData.title
      ? `${pageConfig.title} - ${additionalData.title}`
      : pageConfig.title,
    description: additionalData.description || pageConfig.description,
    keywords: additionalData.keywords || pageConfig.keywords,
  };
};

export default seoConfig;
