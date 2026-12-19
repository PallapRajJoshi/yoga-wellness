import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Blog cover pictures in the public Supabase Storage bucket
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
      // The same, if your project uses its own domain
      ...(supabaseUrl ? [new URL(`${supabaseUrl}/storage/v1/object/public/**`)] : []),
    ],
  },
  experimental: {
    // Room for a 4 MB cover picture plus the article (the default is 1 MB)
    serverActions: { bodySizeLimit: "5mb" },
  },
};

export default nextConfig;
