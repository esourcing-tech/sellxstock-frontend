/** @type {import('next').NextConfig} */
// next.config.js
module.exports = {
  async redirects() {
    return [
      {
        source: '/(.*)',
        has: [{ type: 'host', value: 'http://sellxstock.com' }],
        destination: 'https://sellxstock.com/:path*',
        permanent: true,
      },
    ];
  },
};



