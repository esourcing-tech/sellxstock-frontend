import { MetadataRoute } from "next";

interface Product {
  slug: string;
  category?: string;
  subCategory?: string;
  updatedAt?: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.sellxstock.com";

  let products: Product[] = [];

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (res.ok) {
      const data = (await res.json()) as Product[];
      products = Array.isArray(data) ? data : [];
    }
  } catch (error) {
    console.error("❌ Error fetching products for sitemap:", error);
  }

  // 🧩 Generate /products/:slug URLs
  const productUrls: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${baseUrl}/products/${encodeURIComponent(p.slug)}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // 🧩 Generate /products/category/:categorySlug URLs
  const categories = Array.from(
    new Set(
      products
        .map((p) => p.category?.toLowerCase().trim())
        .filter((cat): cat is string => Boolean(cat))
    )
  );

  const categoryUrls: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/products/category/${encodeURIComponent(cat)}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // 🧩 Generate /products/category/:category/:subCategory URLs
  const subCategories = Array.from(
    new Set(
      products
        .filter((p) => p.category && p.subCategory)
        .map(
          (p) =>
            `${p.category?.toLowerCase().trim()}/${p.subCategory
              ?.toLowerCase()
              .trim()}`
        )
    )
  );

  const subCategoryUrls: MetadataRoute.Sitemap = subCategories.map((path) => ({
    url: `${baseUrl}/products/category/${encodeURIComponent(path)}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  // 🧩 Static URLs (mandatory for Ahrefs)
  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    
    // Hidden admin (for crawlers only)
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/admin`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  // ✅ Combine all cleanly and return
  const sitemap: MetadataRoute.Sitemap = [
    ...staticUrls,
    ...categoryUrls,
    ...subCategoryUrls,
    ...productUrls,
  ];

  return sitemap;
}
