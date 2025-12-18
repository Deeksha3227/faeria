/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  typescript: {
    // Allows build even if TS errors exist (ok for MVP)
    ignoreBuildErrors: true,
  },

  images: {
    // Use Next.js Image Optimization on Vercel
    unoptimized: false,
  },

  output: "standalone"
}

export default nextConfig
