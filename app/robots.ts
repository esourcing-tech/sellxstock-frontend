import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.sellxstock.com";

  return {
    rules: {
      userAgent: "*", // all search engines allowed
      allow: "/",
      disallow: ["/admin", "/api"], // restrict sensitive routes
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
