import "./globals.css";

export const metadata = {
  title: "Pokémon de 1 à 100",
  description: "Liste des 100 premiers Pokémon avec PokéAPI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
