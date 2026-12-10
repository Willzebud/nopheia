import type { Metadata } from "next";

// URL canonique propre à cette page (remplace celle de l'accueil héritée du layout racine).
export const metadata: Metadata = {
  alternates: { canonical: "https://nopheia.fr/soin-signature-gad" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
