import type {
  CategorieAnnonce,
  EtatAnnonce,
  StatutAnnonce,
  StatutCommande,
} from "./types";

export const libellesCategorie: Record<CategorieAnnonce, string> = {
  mode: "Mode",
  deco: "Déco",
};

export const libellesEtat: Record<EtatAnnonce, string> = {
  neuf: "Neuf",
  tres_bon_etat: "Très bon état",
  bon_etat: "Bon état",
  mauvais_etat: "Mauvais état",
};

export const libellesStatut: Record<StatutAnnonce, string> = {
  disponible: "Disponible",
  reserve: "Réservé",
  vendu: "Vendu",
};

export const libellesStatutCommande: Record<StatutCommande, string> = {
  en_attente: "En attente",
  payee: "Payée",
  annulee: "Annulée",
};

// Formate les nombres en euro
export function formatPrix(prix: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(prix);
}
