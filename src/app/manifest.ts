import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Pegah Ashrafi — Portfolio",
    short_name: "Pegah",
    description: "پورتفولیوی شخصی پگاه اشرفی",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#e7d3a7",
    theme_color: "#5b0f18",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
