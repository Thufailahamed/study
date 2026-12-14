import type { MetadataRoute } from "next";
import { brand } from "@study/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${brand} Study`, short_name: brand, start_url: "/", scope: "/", display: "standalone",
    background_color: "#f7f8f4", theme_color: "#183f34",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
