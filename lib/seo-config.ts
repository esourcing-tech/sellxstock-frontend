// lib/seo-config.ts

// -------------------- INTERFACES --------------------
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
  keywords?: string;
  openGraph?: {
    title: string;
    description: string;
    url?: string;
    type?: string;
    images?: { url: string; width?: number; height?: number; alt?: string }[];
  };
  structuredData?: Record<string, string>;
}

interface PageSEOConfig {
  [key: string]: SEOData;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  description?: string;
  price?: number;
  image?: string;
}

// -------------------- MAIN SEO CONFIG --------------------
export const seoConfig = {
  defaults: {
    title: "SellxStock | Buy & Sell Industrial Scrap Materials Online - MEP Marketplace",
    description:
      "India's leading B2B platform for mechanical, electrical, and plumbing scrap materials. Connect with verified buyers & sellers of industrial scrap. Quality assured materials with secure transactions.",
    keywords:
      "industrial scrap materials, buy scrap mechanical, sell electrical scrap, plumbing materials scrap, MEP scrap marketplace, industrial waste recycling, scrap buyers India, scrap sellers platform, mechanical scrap, electrical scrap, plumbing scrap, industrial materials marketplace",
    author: "SellxStock Team",
    siteUrl: "https://www.sellxstock.com",
    image: "https://www.sellxstock.com/og-image.jpg",
    twitterHandle: "@sellxstock",
    locale: "en_IN",
    type: "website",
  },

  // -------------------- STATIC PAGE SEO --------------------
  pages: {
    home: {
      title: "SellxStock | Buy & Sell Industrial Scrap Materials - MEP Marketplace India",
      description:
        "India's #1 B2B platform for mechanical, electrical & plumbing scrap materials. 5000+ verified buyers & sellers. Quality industrial scrap with secure payment options. Enquire now!",
      keywords:
        "industrial scrap marketplace, buy scrap materials online, sell industrial waste, MEP materials India, mechanical scrap buyers, electrical scrap sellers, plumbing materials marketplace, industrial recycling platform",
    },
    about: {
      title: "About SellxStock | Industrial Scrap Materials Marketplace",
      description:
        "Learn about SellxStock - India's fastest growing industrial scrap materials platform. Our mission to transform MEP scrap trading with technology, transparency & trust since 2024.",
      keywords:
        "about SellxStock, industrial scrap company, MEP marketplace story, scrap trading platform, our mission, industrial recycling initiative, trusted scrap marketplace",
    },
    contact: {
      title: "Contact SellxStock | Industrial Scrap Materials Support & Sales Team",
      description:
        "Get in touch with SellxStock for industrial scrap material enquiries, technical support, or partnership opportunities. Call +91-7021980864 or email stocksell2025@gmail.com",
      keywords:
        "contact SellxStock, industrial scrap support, MEP materials helpline, scrap trading contact, customer care, sales enquiry, technical support scrap materials",
    },
    terms: {
      title: "Terms & Conditions | SellxStock Industrial Scrap Materials Platform",
      description:
        "Read SellxStock terms and conditions for industrial scrap material trading. User agreements, transaction policies, and platform rules for buyers and sellers.",
      keywords:
        "SellxStock terms conditions, industrial scrap platform rules, MEP marketplace terms, buyer seller agreement, scrap trading policies, user terms conditions",
    },
    privacy: {
      title: "Privacy Policy | SellxStock - Industrial Scrap Materials Data Protection",
      description:
        "SellxStock privacy policy for industrial scrap materials platform. Learn how we protect your business data, secure transactions, and ensure confidentiality in MEP scrap trading.",
      keywords:
        "SellxStock privacy policy, industrial data protection, scrap trading security, MEP marketplace privacy, business data security, confidentiality industrial scrap",
    },
    enquire: {
      title: "Enquire Now | Buy/Sell Industrial Scrap Materials - SellxStock Form",
      description:
        "Submit your enquiry to buy or sell mechanical, electrical & plumbing scrap materials on SellxStock. Get instant quotes from verified industrial scrap buyers & sellers. Quick response!",
      keywords:
        "scrap materials enquiry form, buy industrial scrap, sell MEP materials, scrap quotation request, industrial waste enquiry, mechanical scrap buyers, electrical scrap sellers, plumbing materials quote",
    },
    form: {
      title: "Enquire Form | Buy/Sell Industrial Scrap Materials - SellxStock",
      description:
        "Submit your enquiry form to buy or sell mechanical, electrical & plumbing scrap materials. Get competitive quotes from verified industrial scrap traders across India.",
      keywords:
        "scrap materials enquiry form, industrial scrap quotation, MEP materials form, buy scrap online, sell industrial waste, scrap trading form",
    },
  } as PageSEOConfig,

  // -------------------- DYNAMIC SEO GENERATORS --------------------
  dynamic: {
    slug: (slug: string, pageType: string = "Industrial Scrap Materials"): SEOData => ({
      title: `${slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ")} | ${pageType} - SellxStock`,
      description: `Buy and sell ${slug.replace(/-/g, " ")} scrap materials on India's leading industrial marketplace.`,
      keywords: `${slug} scrap, ${slug.replace(/-/g, " ")} materials, industrial ${slug}, MEP ${slug}`,
      openGraph: {
        title: `${slug.replace(/-/g, " ")} Scrap | SellxStock`,
        description: `Connect with verified buyers and sellers of ${slug.replace(/-/g, " ")} scrap materials.`,
        url: `https://www.sellxstock.com/${slug}`,
        type: "product",
      },
      structuredData: {
        "@context": "https://schema.org",
        "@type": "Product",
        name: `${slug.replace(/-/g, " ")} Scrap Materials`,
        description: `High-quality ${slug.replace(/-/g, " ")} scrap materials available for trading.`,
      },
    }),

    category: (categoryName: string): SEOData => ({
      title: `${categoryName} Scrap Materials | Buy/Sell ${categoryName} Industrial Scrap - SellxStock`,
      description: `India's largest marketplace for ${categoryName.toLowerCase()} scrap materials.`,
      keywords: `${categoryName.toLowerCase()} scrap materials, buy ${categoryName.toLowerCase()} scrap, sell ${categoryName.toLowerCase()} industrial waste`,
      openGraph: {
        title: `${categoryName} Scrap | SellxStock`,
        description: `Trade ${categoryName} scrap materials with verified industrial traders.`,
        url: `https://www.sellxstock.com/category/${categoryName.toLowerCase()}`,
        type: "website",
      },
    }),

    subcategory: (categoryName: string, subcategoryName: string): SEOData => ({
      title: `${subcategoryName} ${categoryName} Scrap | SellxStock`,
      description: `Marketplace for ${subcategoryName} ${categoryName} scrap materials.`,
      keywords: `${subcategoryName} ${categoryName.toLowerCase()} scrap, buy ${subcategoryName} scrap`,
      openGraph: {
        title: `${subcategoryName} ${categoryName} Scrap Trading | SellxStock`,
        description: `Find the best deals for ${subcategoryName} ${categoryName} scrap materials.`,
        url: `https://www.sellxstock.com/category/${categoryName.toLowerCase()}/${subcategoryName.toLowerCase()}`,
        type: "website",
      },
    }),

    product: (product: Product): SEOData => ({
      title: `${product.name} | ${product.category} Scrap Materials - SellxStock`,
      description: `Buy or sell ${product.name} ${product.category.toLowerCase()} scrap material.`,
      keywords: `${product.name} scrap, buy ${product.name}, sell ${product.name}`,
      openGraph: {
        title: `${product.name} Scrap | SellxStock`,
        description: `Trade ${product.name} ${product.category.toLowerCase()} scrap materials.`,
        url: `https://www.sellxstock.com/product/${product.id}`,
        type: "product",
        images: product.image ? [{ url: product.image }] : [],
      },
    }),
  },

  // -------------------- COMPONENT SEO --------------------
  components: {
    footer: {
      title: "SellxStock | Industrial Scrap Marketplace - Useful Links & Resources",
      description:
        "Explore SellxStock footer for important links, resources, and information about industrial scrap materials trading.",
    },
    enquireForm: (productName?: string, category?: string): SEOData => ({
      title: `Quick Enquiry - ${productName || "Industrial Scrap Materials"} | SellxStock`,
      description: `Submit quick enquiry for ${productName || "industrial scrap materials"}${category ? ` in ${category}` : ""}.`,
    }),
  },
};

// -------------------- HELPER FUNCTIONS --------------------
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

// ✅ FIXED VERSION OF generateDynamicSeo
export const generateDynamicSeo = (
  type: "slug" | "category" | "subcategory" | "product",
  ...args: [string, string?] | [Product]
): SEOData => {
  switch (type) {
    case "slug":
      return seoConfig.dynamic.slug(args[0] as string, args[1] as string);
    case "category":
      return seoConfig.dynamic.category(args[0] as string);
    case "subcategory":
      return seoConfig.dynamic.subcategory(args[0] as string, args[1] as string);
    case "product":
      return seoConfig.dynamic.product(args[0] as Product);
    default:
      return seoConfig.defaults;
  }
};

// ✅ FIXED VERSION OF generateComponentSeo
export const generateComponentSeo = <
  K extends keyof typeof seoConfig.components
>(
  component: K,
  ...args: typeof seoConfig.components[K] extends (...a: infer P) => SEOData ? P : []
): SEOData => {
  const componentConfig = seoConfig.components[component];

  if (typeof componentConfig === "function") {
    // ✅ Properly type-cast only when it's a function
    const func = componentConfig as (...a: typeof args) => SEOData;
    return func(...args);
  }

  // ✅ Static SEO object case
  return componentConfig as SEOData;
};



// -------------------- DEFAULT META DATA --------------------
export const defaultOpenGraph = {
  type: "website",
  siteName: "SellxStock - Industrial Scrap Materials Marketplace",
  title: "SellxStock | Industrial Scrap Materials B2B Marketplace",
  description:
    "Connect with verified buyers & sellers of mechanical, electrical, and plumbing scrap materials. India's trusted industrial scrap marketplace.",
  images: [
    {
      url: "https://www.sellxstock.com/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "SellxStock - Industrial Scrap Materials Marketplace",
    },
  ],
};

export const defaultStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SellxStock",
  url: "https://www.sellxstock.com",
  logo: "https://www.sellxstock.com/logo.png",
  description:
    "India's leading B2B platform for buying and selling industrial scrap materials including mechanical, electrical, and plumbing components.",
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
};

export default seoConfig;
