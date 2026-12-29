export function formatPrix(montant: number): string {
  const formateur = new Intl.NumberFormat("fr-SN", {
    style: "currency",
    currency: "XOF",
    maximumFractionDigits: 0,
  });
  return formateur.format(montant).replace("F CFA", "F CFA");
}