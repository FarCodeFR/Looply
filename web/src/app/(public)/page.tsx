import Link from "next/link";

// Page d'accueil, à l'adresse "/".
const HomePage = () => {
  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-looply uppercase">
        <span className="size-2 rounded-full bg-looply-green" />
        Seconde main
      </p>
      <h1 className="text-4xl font-bold tracking-tight">
        Chaque objet a une seconde histoire.
      </h1>
      <p className="text-lg leading-8 text-black/70">
        Looply réunit des particuliers autour de vêtements et d&apos;objets
        déco de seconde main. Tu parcours la sélection et tu réserves une
        pièce.
      </p>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-looply-orange px-4 py-2 text-xs font-semibold tracking-wide text-black uppercase">
          Mode
        </span>
        <span className="rounded-full border border-black bg-white px-4 py-2 text-xs font-semibold tracking-wide uppercase">
          Déco
        </span>
      </div>
      <Link
        href="/products"
        className="inline-flex h-11 w-fit items-center rounded-full bg-looply-orange px-5 text-sm font-semibold text-black"
      >
        Voir la sélection
      </Link>
    </div>
  );
};

export default HomePage;
