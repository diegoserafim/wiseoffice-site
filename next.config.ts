import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    if (process.env.NODE_ENV !== "development") {
      return [];
    }

    return [
      {
        source: "/api/webhooks/site-contact",
        destination: "https://gestao.wiseoffice.biz/api/webhooks/site-contact",
      },
    ];
  },
  experimental: {
    webpackBuildWorker: false,
  },
};

export default nextConfig;
