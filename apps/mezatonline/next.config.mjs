/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // macOS can offload files in this workspace, stalling production cache reads.
    turbopackFileSystemCacheForBuild: false,
  },
  transpilePackages: [
    "@mezatonline/i18n",
    "@shared/auth",
    "@shared/env",
    "@shared/mezatonline-lib",
    "@shared/runtime",
    "@shared/ui",
    "@shared/ui_old",
    "@shared/utils",
  ],
};

export default nextConfig;
