import type { MetadataRoute } from "next";

// robots.txt natif Next.js (remplace le fichier statique public/robots.txt).
// Mêmes règles qu'avant ; la ligne « Sitemap: …/LogoGoogle.png » est retirée :
// une directive Sitemap doit désigner un sitemap XML, pas une image.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/images/LogoGoogle.png" },
    host: "https://nopheia.fr",
    sitemap: "https://nopheia.fr/sitemap.xml",
  };
}
