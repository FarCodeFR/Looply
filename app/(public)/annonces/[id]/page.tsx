import { getAnnonce } from "@/lib/mocks/mock-annonces";
import { notFound } from "next/navigation";
import styles from "@/styles/Annonce.module.css";
import Link from "next/link";
import {
  formatPrix,
  libellesCategorie,
  libellesEtat,
  libellesStatut,
} from "@/lib/format";
import BoutonAcheter from "@/components/BoutonAcheter";

type ParamsProps = {
  params: Promise<{ id: string }>;
};

export default async function AnnoncePage({ params }: ParamsProps) {
  const { id } = await params;

  const annonce = await getAnnonce(id);
  if (!annonce) notFound();

  return (
    <article className={styles.fiche}>
      <Link href={"/annonces"} className={styles.retour}>
        ← Retour aux annonces
      </Link>

      <div className={styles.grille}>
        <div className={styles.image}>
          {/* 👉 badge seulement si l'annonce n'est pas disponible */}
          {annonce.statut != "disponible" && (
            <span className={styles.badge}>
              {libellesStatut[annonce.statut]}
            </span>
          )}
        </div>

        <div className={styles.infos}>
          <span className={styles.categorie}>
            {libellesCategorie[annonce.categorie]}
          </span>
          <h1 className={styles.titre}>{annonce.titre}</h1>

          <div className={styles.prixLigne}>
            <span className={styles.prix}>{formatPrix(annonce.prix)}</span>
            {/* 👉 prix barré seulement s'il y a une promo */}
            {annonce.prixOrigine && (
              <s className={styles.prixOrigine}>
                {formatPrix(annonce.prixOrigine)}
              </s>
            )}
          </div>

          <dl className={styles.details}>
            <div>
              <dt>État</dt>
              <dd>{libellesEtat[annonce.etat]}</dd>
            </div>
            <div>
              <dt>Publiée le</dt>
              <dd>{annonce.dateCreation}</dd>
            </div>
          </dl>

          <p className={styles.description}>{annonce.description}</p>

          <div className={styles.action}>
            <BoutonAcheter statut={annonce.statut} />
          </div>
        </div>
      </div>
    </article>
  );
}
