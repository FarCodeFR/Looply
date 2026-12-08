export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <nav>Mes achats · Mes annonces</nav>
      <main>{children}</main>
    </div>
  );
}
