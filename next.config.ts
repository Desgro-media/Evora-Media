import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    // WebP only: AVIF files are a little smaller but take seconds to prepare on a first visit.
    formats: ["image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2560],
    imageSizes: [128, 256, 320],
    qualities: [75],
  },
  turbopack: { root: __dirname },
};

export default config;
