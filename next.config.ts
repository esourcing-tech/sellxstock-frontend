/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // NON-WWW → WWW
      {
        source: "/:path*",
        has: [{ type: "host", value: "sellxstock.com" }],
        destination: "https://www.sellxstock.com/:path*",
        permanent: true,
      }
    ];
  },
};

module.exports = nextConfig;
