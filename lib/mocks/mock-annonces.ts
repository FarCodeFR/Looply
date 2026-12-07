import "server-only";
import type { Annonce } from "../types";
import { setTimeout as wait } from "node:timers/promises";

const annonces: Annonce[] = [
  {
    id: "1",
    titre: "Veste en jean vintage",
    description: "Levi's des années 90, taille M.",
    prix: 3500,
    prixOrigine: 4500,
    categorie: "mode",
    etat: "tres_bon_etat",
    statut: "disponible",
    dateCreation: "2026-12-01T10:00:00Z",
  },
  {
    id: "2",
    titre: "Lampe de bureau en laiton",
    description: "Lampe articulée années 70, fonctionne parfaitement.",
    prix: 4800,
    categorie: "deco",
    etat: "bon_etat",
    statut: "disponible",
    dateCreation: "2026-12-02T14:30:00Z",
  },
  {
    id: "3",
    titre: "Robe d'été fleurie",
    description: "Portée deux fois, taille S, tissu léger.",
    prix: 1800,
    prixOrigine: 2500,
    categorie: "mode",
    etat: "tres_bon_etat",
    statut: "disponible",
    dateCreation: "2026-12-03T09:15:00Z",
  },
  {
    id: "4",
    titre: "Miroir rond en rotin",
    description: "Diamètre 60 cm, idéal pour une entrée.",
    prix: 3200,
    categorie: "deco",
    etat: "neuf",
    statut: "reserve",
    dateCreation: "2026-12-03T17:45:00Z",
  },
  {
    id: "5",
    titre: "Baskets blanches cuir",
    description: "Pointure 42, semelle un peu usée.",
    prix: 2500,
    categorie: "mode",
    etat: "bon_etat",
    statut: "vendu",
    dateCreation: "2026-12-04T11:00:00Z",
  },
  {
    id: "6",
    titre: "Vase en céramique bleu",
    description: "Pièce artisanale, petite ébréchure à la base.",
    prix: 1500,
    categorie: "deco",
    etat: "mauvais_etat",
    statut: "disponible",
    dateCreation: "2026-12-05T08:20:00Z",
  },
  {
    id: "7",
    titre: "Manteau en laine camel",
    description: "Taille L, coupe longue, très chaud.",
    prix: 6000,
    prixOrigine: 8500,
    categorie: "mode",
    etat: "tres_bon_etat",
    statut: "disponible",
    dateCreation: "2026-12-06T16:10:00Z",
  },
  {
    id: "8",
    titre: "Coussins en lin (lot de 2)",
    description: "Housses lavables, coloris terracotta.",
    prix: 2200,
    categorie: "deco",
    etat: "neuf",
    statut: "disponible",
    dateCreation: "2026-12-07T10:00:00Z",
  },
];

const SIMULER_ERREUR = process.env.SIMULER_ERREUR === "true";

export async function getAnnonces() {
  await wait(800);

  if (SIMULER_ERREUR && Math.random() < 0.2) {
    throw new Error("Impossible de charger les annonces");
  }

  return annonces;
}

export async function getAnnonce(id: string) {
  await wait(400);
  return annonces.find((item) => item.id === id);
}
