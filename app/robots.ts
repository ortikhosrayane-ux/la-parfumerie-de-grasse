import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/panier", "/checkout", "/commande-confirmee", "/api/"],
      },
    ],
    sitemap: "https://vpsdirect.fr/sitemap.xml",
  };
}
