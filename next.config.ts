import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: false,
  async headers() {
    return [
      {
        source: "/sanity-cdn/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "*" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/sanity-cdn/:path*",
        destination: "https://cdn.sanity.io/:path*",
      },
      // Interface web de l'app CLVM (page cachée, sans lien sur le site) : servie par Firebase Hosting.
      { source: "/app", destination: "https://clvm-52c33.web.app/app/" },
      { source: "/app/:path*", destination: "https://clvm-52c33.web.app/app/:path*" },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
