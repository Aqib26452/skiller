import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Disable ESLint during the build process (this will let the build complete even if there are linting errors)
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
