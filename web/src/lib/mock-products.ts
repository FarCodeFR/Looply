import { connection } from "next/server";
import type { Product } from "./types";

const products: Product[] = [
  {
    id: "42",
    title: "Veste en laine bordeaux",
    description:
      "Portée deux hivers, puis oubliée au fond d'une penderie. La doublure est intacte, un bouton a été repris.",
    category: "Mode",
    startsAt: "2026-12-02T10:00:00.000Z",
    city: "Nantes",
    priceCents: 4500,
    capacity: 1,
  },
  {
    id: "7",
    title: "Lampe opaline",
    description:
      "Elle éclairait un couloir pendant vingt ans. Le pied est en laiton, l'abat-jour a une petite étoile.",
    category: "Déco",
    startsAt: "2026-12-04T14:00:00.000Z",
    city: "Nantes",
    priceCents: 3500,
    capacity: 1,
  },
  {
    id: "15",
    title: "Robe fleurie des années 70",
    description:
      "Chinée dans une armoire de famille. Le coton a gardé ses couleurs, la taille est marquée.",
    category: "Mode",
    startsAt: "2026-12-06T09:30:00.000Z",
    city: "Rezé",
    priceCents: 2800,
    capacity: 1,
  },
  {
    id: "3",
    title: "Miroir soleil",
    description:
      "Accroché au-dessus d'une commode, puis décroché au moment d'un déménagement. Les rayons sont complets.",
    category: "Déco",
    startsAt: "2026-12-08T16:00:00.000Z",
    city: "Nantes",
    priceCents: 6200,
    capacity: 1,
  },
  {
    id: "21",
    title: "Manteau croisé",
    description:
      "Acheté pour un hiver à Paris, trop grand ensuite. La laine est dense, les poches sont profondes.",
    category: "Mode",
    startsAt: "2026-12-09T11:00:00.000Z",
    city: "Saint-Herblain",
    priceCents: 5500,
    capacity: 1,
  },
  {
    id: "8",
    title: "Fauteuil en velours",
    description:
      "Il a vécu dans un salon trop petit. Le velours vert a pâli sur un accoudoir, le bois est stable.",
    category: "Déco",
    startsAt: "2026-12-10T08:00:00.000Z",
    city: "Nantes",
    priceCents: 8900,
    capacity: 1,
  },
  {
    id: "11",
    title: "Chemise en lin",
    description:
      "Lavée souvent, jamais repassée vraiment. Le col tient encore, le lin est devenu souple.",
    category: "Mode",
    startsAt: "2026-12-11T13:20:00.000Z",
    city: "Rezé",
    priceCents: 1800,
    capacity: 1,
  },
  {
    id: "33",
    title: "Vase en grès",
    description:
      "Tourné dans un atelier du quartier, offert puis laissé sur une étagère. Une pièce, sans éclat.",
    category: "Déco",
    startsAt: "2026-12-12T18:00:00.000Z",
    city: "Nantes",
    priceCents: 2400,
    capacity: 1,
  },
];

// Attend un certain nombre de millisecondes, pour imiter une API lente.
const wait = (ms: number) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// Renvoie tous les produits.
export const getProducts = async () => {
  // Sans cette ligne, Next.js calculerait la page une seule fois au build,
  // et on ne verrait plus le chargement ni l'erreur à chaque visite.
  await connection();

  await wait(800);

  // Une fois sur trois, on simule une panne pour voir la page error.tsx.
  if (Math.random() < 0.3) {
    throw new Error("Impossible de charger la sélection.");
  }

  return products;
};

// Renvoie un seul produit, ou undefined s'il n'existe pas.
export const getProduct = async (id: string) => {
  await connection();
  await wait(400);

  for (const product of products) {
    if (product.id === id) {
      return product;
    }
  }

  return undefined;
};

// Le prix est stocké en centimes : 4500 devient "45,00 €".
export const formatPrice = (cents: number) => {
  const euros = cents / 100;
  return euros.toFixed(2).replace(".", ",") + " €";
};

// Affiche une date ISO en français, par exemple "2 décembre 2026".
export const formatListed = (isoDate: string) => {
  const date = new Date(isoDate);
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris",
  });
};
