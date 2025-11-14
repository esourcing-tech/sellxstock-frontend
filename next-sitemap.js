/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://sellxstock.com", // ✅ your domain
  generateRobotsTxt: true,               
  sitemapSize: 5000,
  changefreq: "daily",
  priority: 0.7,
  autoLastmod: true,
  outDir: "./public",
  exclude: ["/admin/*", "/api/*"], // ✅ hide admin & API from Google
};
