import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vastuvidya.maxsolz.in",
      },
    ],
  },
  async redirects() {
    const legacyBlogSlugs = [
      "introduction-to-vastu-vidya",
      "yogsutra-energy-channels-in-vastu",
      "five-great-elements",
      "directions",
      "purification-of-land",
      "auspicious-entries",
      "planets-and-vastupurush-mandala",
      "vithishula-road-hitting",
    ];
    return legacyBlogSlugs.map((slug) => ({
      source: `/${slug}`,
      destination: `/blog/${slug}`,
      permanent: true,
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
