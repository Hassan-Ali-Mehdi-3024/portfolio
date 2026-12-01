import type { NextConfig } from "next";

// hassanalimehdi.dev has moved to hassanalimehdi.com (Dec 2026).
// Every old URL answers with a permanent 301 so search engines carry
// the old pages' standing over to the new site.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/about", destination: "https://hassanalimehdi.com/about/", statusCode: 301 },
      { source: "/contact", destination: "https://hassanalimehdi.com/about/", statusCode: 301 },
      { source: "/:path*", destination: "https://hassanalimehdi.com/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
