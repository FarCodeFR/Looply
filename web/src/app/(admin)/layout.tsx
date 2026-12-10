import Link from "next/link";

// Layout du groupe (admin) : une barre noire à gauche et le contenu à droite.
// Il remplace complètement le header public, l'admin a sa propre mise en page.
const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-full flex-1">
      <aside className="flex w-56 shrink-0 flex-col bg-black px-5 py-8 text-white">
        <p className="text-2xl font-bold tracking-tight text-looply">Looply</p>
        <p className="mt-1 text-xs font-semibold tracking-wide text-white/60 uppercase">
          Administration
        </p>
        {/* Seul "Retour au site" est un vrai lien, le reste est décoratif. */}
        <nav className="mt-8 flex flex-col gap-3 text-sm">
          <span className="font-semibold">Tableau de bord</span>
          <span className="text-white/60">Annonces</span>
          <span className="text-white/60">Utilisateurs</span>
          <Link href="/" className="mt-4 text-white/60 hover:text-white">
            Retour au site
          </Link>
        </nav>
      </aside>
      <div className="flex-1 px-8 py-8">{children}</div>
    </div>
  );
};

export default AdminLayout;
