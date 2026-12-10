import type { MetadataRoute } from "next";

const SITE_URL = "https://nopheia.fr";
// Date de dernière modification reprise des anciens fichiers public/sitemap*.xml.
const lastModified = new Date("2025-04-29T00:00:00+00:00");

// sitemap.xml natif Next.js (remplace public/sitemap.xml et public/sitemap-0.xml).
// Mêmes pages, fréquences et priorités ; chaque URL est identique au lien canonique de la page.
// Pas d'entrée images : Next les place avant <lastmod>, ce qui invalide le schéma sitemap 0.9.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, MetadataRoute.Sitemap[number]["changeFrequency"], number][] = [
    ["/", "weekly", 1.0],
    ["/tout-savoir-sur-le-gad", "monthly", 0.8],
    ["/nopheia", "monthly", 0.7],
    ["/resultats", "monthly", 0.8],
    ["/soin-signature-gad", "monthly", 0.8],
    ["/gad-detox-plus", "monthly", 0.7],
    ["/belly-gad", "monthly", 0.7],
    ["/tarifs", "monthly", 0.6],
  ];
  return pages.map(([path, changeFrequency, priority]) => ({
    url: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
