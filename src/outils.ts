import type { LignePanier, Produit, Tri } from "./types.ts";

const formateur = new Intl.NumberFormat("fr-SN", {
  style: "currency",
  currency: "XOF",
  maximumFractionDigits: 0
});

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}

export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  switch (tri) {
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) => a.nom.localeCompare(b.nom, "fr"));
    case "aucun":
    default:
      return [...produits];
  }
}

export function estTri(valeur: string): valeur is Tri {
  return valeur === "aucun" || valeur === "prix-croissant" ||
    valeur === "prix-decroissant" || valeur === "nom";
}

export function panierVersTexte(panier: LignePanier[]): string {
  return JSON.stringify(panier.map(ligne => ({
    id: ligne.produit.id,
    quantite: ligne.quantite
  })));
}

export function texteVersPanier(texte: string | null, produits: Produit[]): LignePanier[] {
  if (texte === null) return [];
  try {
    const donnees: unknown = JSON.parse(texte);
    if (!Array.isArray(donnees)) return [];
    const resultat: LignePanier[] = [];
    for (const element of donnees) {
      if (typeof element !== "object" || element === null) continue;
      if (!("id" in element) || !("quantite" in element)) continue;
      const id = element.id;
      const quantite = element.quantite;
      if (typeof id !== "number" || typeof quantite !== "number" ||
          !Number.isInteger(quantite) || quantite <= 0) continue;
      const produit = produits.find(p => p.id === id);
      if (!produit || produit.stock <= 0) continue;
      const quantiteSure = Math.min(quantite, produit.stock);
      const deja = resultat.find(l => l.produit.id === id);
      if (deja) deja.quantite = Math.min(deja.quantite + quantiteSure, produit.stock);
      else resultat.push({ produit, quantite: quantiteSure });
    }
    return resultat;
  } catch {
    return [];
  }
}
