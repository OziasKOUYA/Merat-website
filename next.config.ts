import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// Adresses de cet ordinateur sur le réseau local : permet de tester `npm run dev` depuis un téléphone.
const lanAddresses = Object.values(networkInterfaces())
  .flatMap((list) => list ?? [])
  .filter((a) => a.family === "IPv4" && !a.internal)
  .map((a) => a.address);

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  allowedDevOrigins: lanAddresses,
  // Le modèle 3D reste 30 jours en cache : renommez le fichier si vous le remplacez.
  headers: async () => [
    { source: "/models/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] },
  ],
};

export default nextConfig;
