/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ensure proper asset handling for deployment
  trailingSlash: false,
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    serverComponentsExternalPackages: ['lightweight-charts']
  }
}

module.exports = nextConfig
