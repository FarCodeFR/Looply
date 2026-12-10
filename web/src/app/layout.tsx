import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Titre de l'onglet : "Looply" sur l'accueil, "Sélection | Looply" ailleurs.
export const metadata: Metadata = {
  title: {
    default: "Looply",
    template: "%s | Looply",
  },
  description: "Looply, vêtements et objets déco de seconde main",
};

// Layout racine : obligatoire, c'est lui qui contient <html> et <body>.
const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
};

export default RootLayout;
