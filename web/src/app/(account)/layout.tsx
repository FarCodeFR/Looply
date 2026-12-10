import Link from "next/link";

// Layout du groupe (account) : il entoure toutes les pages de l'espace compte.
// Les parenthèses du dossier n'apparaissent pas dans l'adresse :
// la page est à "/account", pas à "/(account)/account".
const AccountLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-8">
      <div className="flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-looply uppercase">
          <span className="size-2 rounded-full bg-looply-green" />
          Espace compte
        </p>
        <Link href="/" className="text-sm font-medium hover:opacity-60">
          Retour au site
        </Link>
      </div>
      {/* Onglets pour l'instant décoratifs, ils ne mènent nulle part. */}
      <nav className="mt-4 flex gap-3 border-b border-black/10 pb-4 text-sm">
        <span className="rounded-full bg-black px-3 py-1 font-semibold text-white">
          Mon compte
        </span>
        <span className="rounded-full border border-black px-3 py-1 font-semibold">
          Mes réservations
        </span>
      </nav>
      <div className="py-8">{children}</div>
    </div>
  );
};

export default AccountLayout;
