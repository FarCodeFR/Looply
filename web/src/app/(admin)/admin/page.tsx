// Titre de l'onglet : "Admin | Looply".
export const metadata = {
  title: "Admin",
};

// Page "/admin" : le tableau de bord, vide pour l'instant.
const AdminPage = () => {
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
      <p className="leading-7 text-black/70">
        {"D'ici, tu suis les annonces publiées dans la sélection."}
      </p>
    </div>
  );
};

export default AdminPage;
