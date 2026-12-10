import type { ChildrenProps } from "@/lib/types";
import Link from "next/link";
import styles from "@/styles/Header.module.css";

export default function PublicLayout({ children }: ChildrenProps) {
  return (
    <>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          Looply
        </Link>
        <nav className={styles.nav}>
          <Link href="/annonces" className={styles.lien}>
            Annonces
          </Link>
          <Link href="/account" className={styles.bouton}>
            Mon compte
          </Link>
        </nav>
      </header>
      <main>{children}</main>
    </>
  );
}
