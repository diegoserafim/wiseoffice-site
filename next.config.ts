import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isDevelopment && {
    async rewrites() {
      return [
        {
          source: "/api/webhooks/site-contact",
          destination: "https://gestao.wiseoffice.biz/api/webhooks/site-contact",
        },
      ];
    },
  }),
  experimental: {
    webpackBuildWorker: false,
  },
};

export default nextConfig;
