import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Direcciones desde las que se permite enviar formularios
      allowedOrigins: [
        "localhost:3000",
        "*.app.github.dev",
        "studious-memory-6v5vpgr5v9w7f4vjx-3000.app.github.dev",
      ],
    },
  },
};

export default nextConfig;