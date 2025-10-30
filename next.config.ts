import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: 'export',
  trailingSlash: true,
  output: 'standalone',
};
module.exports = nextConfig
export default nextConfig;
