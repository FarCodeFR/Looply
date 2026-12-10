export type CategorieAnnonce = "mode" | "deco";

export type EtatAnnonce =
  | "neuf"
  | "tres_bon_etat"
  | "bon_etat"
  | "mauvais_etat";

export type StatutAnnonce = "disponible" | "reserve" | "vendu";

export type StatutCommande = "en_attente" | "payee" | "annulee";

export type Annonce = {
  id: string;
  titre: string;
  description: string;
  prix: number;
  prixOrigine?: number;
  categorie: CategorieAnnonce;
  etat: EtatAnnonce;
  statut: StatutAnnonce;
  dateCreation: string;
};

export type Commande = {
  id: string;
  annonceId: string;
  acheteurId: string;
  statut: StatutCommande;
  dateCreation: string;
};

export type ChildrenProps = {
  children: React.ReactNode;
};
