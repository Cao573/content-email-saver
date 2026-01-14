import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/dashboard',     // The URL you want in the browser
        destination: '/',         // Points to src/app/page.tsx
      },
    ];
  },
};

export default nextConfig;
