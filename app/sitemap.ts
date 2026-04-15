import type { MetadataRoute } from "next";
import { produits } from "@/lib/products";

const BASE = "https://vpsdirect.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const products: MetadataRoute.Sitemap = produits.map((p) => ({
    url: `${BASE}/produit/${p.ref}`,
    lastModified: new Date("2026-01-01"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: BASE,                                    lastModified: new Date(), changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE}/boutique`,                      lastModified: new Date(), changeFrequency: "weekly",  priority: 0.9 },
    { url: `${BASE}/boutique?genre=homme`,          lastModified: new Date(), changeFrequency: "weekly",  priority: 0.8 },
    { url: `${BASE}/boutique?genre=femme`,          lastModified: new Date(), changeFrequency: "weekly",  priority: 0.8 },
    { url: `${BASE}/boutique?genre=mixte`,          lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/guide`,                         lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/faq`,                           lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/a-propos`,                      lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/contact`,                       lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/mentions-legales`,              lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 },
    { url: `${BASE}/cgv`,                           lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 },
    { url: `${BASE}/politique-confidentialite`,     lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 },
    ...products,
  ];
}
