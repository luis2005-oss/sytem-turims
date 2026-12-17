import ListaFavoritos from "../components/ListaFavoritos";

export const metadata = {
  title: "Mis favoritos | Gastronomía de Celendín",
  description: "Tus recetas favoritas de la gastronomía de Celendín.",
  robots: { index: false, follow: false },
};

export default function FavoritosPage() {
  return <ListaFavoritos />;
}