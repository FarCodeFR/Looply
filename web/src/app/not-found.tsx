import Link from "next/link";

// Page introuvable générale : affichée pour toute adresse qui n'existe pas,
// par exemple "/blabla". La fiche produit a sa propre version dans [id].
const NotFound = () => {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-4 px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Page introuvable</h1>
      <p className="text-black/70">Cette adresse ne correspond à aucune page.</p>
      <Link
        href="/"
        className="inline-flex h-11 w-fit items-center rounded-full bg-looply-orange px-5 text-sm font-semibold text-black"
      >
        {"Retour à l'accueil"}
      </Link>
    </div>
  );
};

export default NotFound;
