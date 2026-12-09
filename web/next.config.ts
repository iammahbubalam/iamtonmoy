import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  async redirects() {
    // Routes from the previous version of the site.
    return [
      { source: "/work", destination: "/engineer", permanent: true },
      { source: "/work/:slug", destination: "/engineer/:slug", permanent: true },
      { source: "/zendevz", destination: "/engineer/zendevz", permanent: true },
      { source: "/publications", destination: "/researcher", permanent: true },
      { source: "/research", destination: "/researcher", permanent: true },
      { source: "/experience", destination: "/person", permanent: true },
      { source: "/about", destination: "/person", permanent: true },
    ];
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
