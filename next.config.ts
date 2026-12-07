import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old discipline addresses now live under /works
  async redirects() {
    return ["photography", "graphic-design", "motion-design", "film", "marketing"].map(
      (path) => ({ source: `/${path}`, destination: `/works/${path}`, permanent: true })
    );
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "i.vimeocdn.com",
      },
    ],
  },
};

export default nextConfig;
