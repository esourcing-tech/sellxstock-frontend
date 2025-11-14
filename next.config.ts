/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // 1️⃣ Redirect WWW → NON-WWW
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.sellxstock.com' }],
        destination: 'https://sellxstock.com/:path*',
        permanent: true,
      },

      // 2️⃣ Redirect HTTP → HTTPS
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'sellxstock.com' }],
        destination: 'https://sellxstock.com/:path*',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
