import { notFound } from "next/navigation";
import { BookButton } from "@/components/book-button";
import { formatListed, formatPrice, getProduct } from "@/lib/mock-products";

// Fiche d'un produit, à l'adresse "/products/42" par exemple.
// Le dossier [id] veut dire que cette partie de l'adresse change.
const ProductPage = async ({ params }: PageProps<"/products/[id]">) => {
  // params est une promesse : on attend d'avoir l'id de l'adresse.
  const { id } = await params;
  const product = await getProduct(id);

  // Si le produit n'existe pas, Next.js affiche le fichier not-found.tsx.
  if (!product) {
    notFound();
  }

  return (
    <article className="flex max-w-2xl flex-col gap-6">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-looply uppercase">
        <span className="size-2 rounded-full bg-looply-green" />
        Seconde histoire
      </p>
      <h1 className="text-4xl font-bold tracking-tight">{product.title}</h1>
      <p className="text-black/60">
        {product.category} · {product.city} · {formatPrice(product.priceCents)} · en
        ligne depuis le {formatListed(product.startsAt)}
      </p>
      <p className="text-lg leading-8">{product.description}</p>
      {/* Le reste de la page est rendu sur le serveur, seul ce bouton est interactif. */}
      <BookButton />
    </article>
  );
};

export default ProductPage;
