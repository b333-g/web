import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["underwear-afternoon-widget.ngrok-free.dev"],
  images: {
    qualities: [75, 95, 100],
  },
};

export default nextConfig;
