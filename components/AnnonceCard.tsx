import type { Annonce } from "@/lib/types";
import styles from "@/styles/AnnonceCard.module.css";
import {
  formatPrix,
  libellesCategorie,
  libellesEtat,
  libellesStatut,
} from "@/lib/format";
import Link from "next/link";

type PropsAnnonce = {
  annonce: Annonce;
};

export default function AnnonceCard({ annonce }: PropsAnnonce) {
  return (
    <Link className="lien" href={`/annonces/${annonce.id}`}>
      <article className={styles.card}>
        <div className={styles.image}>
          {annonce.statut === "disponible" && (
            <span className={styles.badge}>
              {libellesStatut[annonce.statut]}
            </span>
          )}
        </div>

        <div className={styles.body}>
          <span className={styles.categorie}>
            {libellesCategorie[annonce.categorie]}
          </span>
          <h2 className={styles.titre}>{annonce.titre}</h2>

          <div className={styles.prixLigne}>
            <span className={styles.prix}>{formatPrix(annonce.prix)}</span>
            {annonce.prixOrigine !== undefined && (
              <s className={styles.prixOrigine}>
                {formatPrix(annonce.prixOrigine)}
              </s>
            )}
          </div>

          <span className={styles.etat}>{libellesEtat[annonce.etat]}</span>
        </div>
      </article>
    </Link>
  );
}
