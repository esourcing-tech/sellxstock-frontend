/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sellstock.s3.ap-south-1.amazonaws.com",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "sellxstock.com" }],
        destination: "https://www.sellxstock.com/:path*",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
