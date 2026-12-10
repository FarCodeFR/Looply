import AnnonceCard from "@/components/AnnonceCard";
import { getAnnonces } from "@/lib/mocks/mock-annonces";
import styles from "@/styles/Annonces.module.css";
import pageStyles from "@/styles/Page.module.css";

export default async function AnnoncesPage() {
  const annonces = await getAnnonces();

  return (
    <section>
      <div className={pageStyles.entete}>
        <h1 className={pageStyles.titre}>Annonces</h1>
      </div>
      <div className={styles.grille}>
        {annonces.map((annonce) => {
          return <AnnonceCard key={annonce.id} annonce={annonce} />;
        })}
      </div>
    </section>
  );
}
