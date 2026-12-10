// "use client" : ce composant tourne dans le navigateur,
// car il réagit à un clic et garde un état (useState).
// C'est le seul Client Component de la fiche produit.
"use client";

import { useState } from "react";

export const BookButton = () => {
  // false au départ, true une fois qu'on a cliqué.
  const [booked, setBooked] = useState(false);

  const handleClick = () => {
    setBooked(true);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={booked}
      className="inline-flex h-11 w-fit items-center justify-center self-start rounded-full bg-looply-orange px-5 text-sm font-semibold text-black transition-colors hover:bg-[#d4841f] disabled:cursor-default disabled:opacity-70"
    >
      {booked ? "Réservation enregistrée" : "Réserver"}
    </button>
  );
};
