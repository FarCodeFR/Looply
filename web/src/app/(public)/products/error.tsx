// error.tsx doit être un Client Component :
// le bouton "Réessayer" a besoin de tourner dans le navigateur.
"use client";

import { useEffect } from "react";

// Next.js nous donne l'erreur et une fonction retry pour relancer la page.
type ProductsErrorProps = {
  error: Error;
  retry: () => void;
};

// Affiché automatiquement quand page.tsx lance une erreur
// (une fois sur trois, à cause de la panne simulée dans getProducts).
const ProductsError = ({ error, retry }: ProductsErrorProps) => {
  // On écrit l'erreur dans la console pour pouvoir la retrouver.
  useEffect(() => {
    console.error(error);
  }, [error]);

  const handleClick = () => {
    retry();
  };

  return (
    <div role="alert" className="flex max-w-lg flex-col gap-4">
      <h1 className="text-3xl font-bold tracking-tight">
        Chargement impossible
      </h1>
      <p className="text-black/70">Impossible de charger la sélection.</p>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex h-11 w-fit items-center rounded-full bg-looply-orange px-5 text-sm font-semibold text-black"
      >
        Réessayer
      </button>
    </div>
  );
};

export default ProductsError;
