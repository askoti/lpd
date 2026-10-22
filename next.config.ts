import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // One canonical host: www → apex. Harmless if the host already does this.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.llamarinepunuesdoni.com" }],
        destination: "https://llamarinepunuesdoni.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
