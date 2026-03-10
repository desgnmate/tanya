/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd64gsuwffb70l.cloudfront.net',
        pathname: '/**',
      },
    ],
  },
  // TypeScript handles its own errors
  typescript: {
    ignoreBuildErrors: false,
  },
  // ESLint also handles its own errors
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;

