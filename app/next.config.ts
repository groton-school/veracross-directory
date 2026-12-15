import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: process.env.DEBUG === 'true',
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true
};

export default nextConfig;
