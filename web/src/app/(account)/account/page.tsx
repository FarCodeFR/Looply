// Titre de l'onglet : "Compte | Looply".
export const metadata = {
  title: "Compte",
};

// Page "/account" : vide pour l'instant, elle sera remplie avec l'API.
const AccountPage = () => {
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <h1 className="text-3xl font-bold tracking-tight">Mon compte</h1>
      <p className="leading-7 text-black/70">
        Tes réservations de pièces apparaîtront ici.
      </p>
    </div>
  );
};

export default AccountPage;
