// Quatre cartes grises qui clignotent, à la place des vraies cartes
// pendant que la sélection se charge.
export const ProductGridSkeleton = () => {
  const cards = [1, 2, 3, 4];

  return (
    <div aria-hidden="true" className="grid gap-4 sm:grid-cols-2">
      {cards.map((card) => (
        <div
          key={card}
          className="h-40 animate-pulse rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
        />
      ))}
    </div>
  );
};
