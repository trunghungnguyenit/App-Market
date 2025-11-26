/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'theappmarket.io',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
