import type { Produit } from "./types.ts";

// Catalogue de démonstration : remplacez ces données par le catalogue exact fourni par le professeur si nécessaire.
export const catalogue: Produit[] = [
  { id: 1, nom: "Boubou brodé", prix: 25000, categorie: "vetements", stock: 8 },
  { id: 2, nom: "Chemise en wax", prix: 15000, categorie: "vetements", stock: 10 },
  { id: 3, nom: "Sandales en cuir", prix: 12000, categorie: "chaussures", stock: 6 },
  { id: 4, nom: "Sac en wax", prix: 10000, categorie: "accessoires", stock: 4 },
  { id: 5, nom: "Babouches", prix: 8000, categorie: "chaussures", stock: 0 },
  { id: 6, nom: "Panier tressé", prix: 5000, categorie: "maison", stock: 12 }
];
