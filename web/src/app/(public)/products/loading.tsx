import { ProductGridSkeleton } from "@/components/product-grid-skeleton";

// Affiché automatiquement par Next.js pendant que page.tsx attend ses données.
// On garde le même titre que la vraie page pour que rien ne saute à l'écran.
const Loading = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-looply uppercase">
          <span className="size-2 rounded-full bg-looply-green" />
          Mode et déco
        </p>
        <h1 className="text-3xl font-bold tracking-tight">La sélection</h1>
      </div>
      <ProductGridSkeleton />
    </div>
  );
};

export default Loading;
