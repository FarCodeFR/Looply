import Link from "next/link";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>
        <Link href="/">Looply</Link>
        <Link href="/annonces">Annonces</Link>
        <Link href="/account">Mon compte</Link>
      </header>
      <main>{children}</main>
    </>
  );
}
