import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kadey.lk - Sri Lankan E-Commerce Marketplace",
    short_name: "Kadey.lk",
    description:
      "Discover authentic Sri Lankan products and services. Shop local crafts, food, clothing, and book services.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/images/base_logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
