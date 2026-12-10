import Link from "next/link";

// Les liens du menu, dans l'ordre d'affichage.
const links = [
  { href: "/products", label: "Sélection" },
  { href: "/account", label: "Compte" },
  { href: "/admin", label: "Admin" },
];

// Layout du groupe (public) : le header grand public autour des pages.
// Il reste affiché quand on navigue entre ces pages.
const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b border-black/10">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 px-6 py-5">
          <Link href="/" className="text-2xl font-bold tracking-tight text-looply">
            Looply
          </Link>
          <nav className="flex gap-5 text-sm font-medium">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-opacity hover:opacity-60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">{children}</main>
    </div>
  );
};

export default PublicLayout;
