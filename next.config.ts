import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'resources.storycraft.digital',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;