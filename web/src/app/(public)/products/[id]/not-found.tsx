import Link from "next/link";

// Affichée quand la fiche appelle notFound(), par exemple pour "/products/999".
const ProductNotFound = () => {
  return (
    <div className="flex max-w-lg flex-col gap-4">
      <h1 className="text-3xl font-bold tracking-tight">
        Pièce introuvable
      </h1>
      <p className="text-black/70">
        Cette pièce n&apos;est pas dans la sélection.
      </p>
      <Link
        href="/products"
        className="inline-flex h-11 w-fit items-center rounded-full border border-black bg-white px-5 text-sm font-semibold"
      >
        Retour à la sélection
      </Link>
    </div>
  );
};

export default ProductNotFound;
