/**
 * Forme provisoire, en attendant openapi.yaml.
 * Conventions du cours : dates ISO 8601 UTC, prix en centimes.
 */
export type Product = {
  id: string;
  title: string;
  description: string;
  category: "Mode" | "Déco";
  startsAt: string;
  city: string;
  priceCents: number;
  capacity: number;
};

export type Booking = {
  id: string;
  productId: string;
  createdAt: string;
  seats: number;
};
