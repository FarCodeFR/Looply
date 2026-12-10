import Link from "next/link";
import { formatPrice, getProducts } from "@/lib/mock-products";

// Titre de l'onglet : "Sélection | Looply".
export const metadata = {
  title: "Sélection",
};

// Page de la sélection, à l'adresse "/products".
// C'est un Server Component : il peut être async et charger ses données lui-même.
const ProductsPage = async () => {
  const products = await getProducts();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-looply uppercase">
          <span className="size-2 rounded-full bg-looply-green" />
          Mode et déco
        </p>
        <h1 className="text-3xl font-bold tracking-tight">La sélection</h1>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {products.map((product) => (
          <li key={product.id}>
            {/* Link change de page sans recharger tout le site. */}
            <Link
              href={`/products/${product.id}`}
              className="flex h-full flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-transform hover:-translate-y-0.5"
            >
              <p className="text-xs font-semibold tracking-wide text-looply uppercase">
                {product.category}
              </p>
              <h2 className="text-lg font-bold tracking-tight">{product.title}</h2>
              <p className="text-sm text-black/60">{product.city}</p>
              <p className="mt-auto w-fit rounded-full border border-black px-3 py-1 text-xs font-semibold tracking-wide uppercase">
                {formatPrice(product.priceCents)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsPage;
