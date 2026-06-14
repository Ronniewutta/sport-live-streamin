/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  staticPageGenerationTimeout: 120,
  compress: true,
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=10, s-maxage=10, stale-while-revalidate=30' },
        ],
      },
    ];
  },
};

export default nextConfig;
