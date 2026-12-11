/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  
  // Vercel Analytics and Speed Insights are automatically enabled when deployed to Vercel
  // We don't need any explicit configuration here
  
  // İzin verilen görüntü kaynaklarını yapılandırın
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: 'vercel-storage.com',
      },
    ],
  },

  // Define security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      ...['/api/admin/:path*', '/api/auth/:path*'].map(source => ({
        source, headers: [{ key: 'Cache-Control', value: 'no-store' }]
      })),
    ];
  },
};

export default nextConfig;
