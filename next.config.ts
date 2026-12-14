import type { NextConfig } from "next";
import redirects from "./src/lib/redirects.json";

// Clinical pages that moved to the telehealth site, plus internal consolidations.
// Single-hop permanent redirects. Keep for at least 12 months after launch.
const nextConfig: NextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/:path+/", destination: "/:path+", permanent: true },
      ...redirects.map((r) => ({ source: r.source, destination: r.destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
