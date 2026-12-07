import type { MetadataRoute } from "next";

/** Web app manifest: name, colours and icons when the site is saved to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Playa Luna · Beach club e ristorante a Marina di Varcaturo",
    short_name: "Playa Luna",
    description: "Lido, ristorante sul mare, piscina per bambini ed eventi a Marina di Varcaturo.",
    start_url: "/",
    display: "browser",
    background_color: "#f5f0e7",
    theme_color: "#27251f",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
