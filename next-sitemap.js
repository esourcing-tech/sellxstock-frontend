/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.sellxstock.com", // ✅ your domain
  generateRobotsTxt: true,               
  sitemapSize: 5000,
  changefreq: "daily",
  priority: 0.7,
  autoLastmod: true,
  outDir: "./public",
  exclude: ["/admin/*", "/api/*", "/products", "/enquiries"], // ✅ hide admin & API from Google
};
