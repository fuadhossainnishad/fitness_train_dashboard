import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [{
      protocol: 'http',
      hostname: '**'
    }, {
      protocol: 'https',
      hostname: '**'
    }]
  },
  redirects: async () => [
    {
      source: '/',
      destination: '/login',
      permanent: true
    }]
};

export default nextConfig;
