import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "React and Next.js Learning Quiz",
    short_name: "Next Quiz",
    description:
      "A mobile-first quiz app for practicing React and Next.js documentation topics.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f6f3eb",
    theme_color: "#25312b",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
