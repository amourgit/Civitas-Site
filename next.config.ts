import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React strict mode for better dev experience
  reactStrictMode: true,

  // Experimental features
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },

  // Image optimization — allow external sources if needed
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
