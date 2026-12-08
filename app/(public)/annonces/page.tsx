import AnnonceCard from "@/components/AnnonceCard";
import { getAnnonces } from "@/lib/mocks/mock-annonces";
import styles from "@/styles/AnnonceCard.module.css";

export default async function AnnoncesPage() {
  const annonces = await getAnnonces();

  return (
    <section>
      <h1>Annonces</h1>
      <div className={styles.grille}>
        {annonces.map((annonce) => {
          return <AnnonceCard key={annonce.id} annonce={annonce} />;
        })}
        ;
      </div>
    </section>
  );
}
