"use client";

import { libellesStatut } from "@/lib/format";
import { Annonce } from "@/lib/types";
import { useState } from "react";
import styles from "@/styles/BoutonAcheter.module.css";

type BoutonAcheterProps = {
  statut: Annonce["statut"];
};

export default function BoutonAcheter({ statut }: BoutonAcheterProps) {
  const [isClicked, setIsClicked] = useState(false);

  function acheter() {
    setIsClicked(true);
  }

  let texte = "Acheter";
  if (statut !== "disponible") {
    texte = libellesStatut[statut];
  } else if (isClicked) {
    texte = "Ajouté";
  }

  return (
    <button
      className={styles.bouton}
      disabled={isClicked || statut !== "disponible"}
      onClick={acheter}
    >
      {texte}
    </button>
  );
}
