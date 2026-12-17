import styles from "./gastronomia.module.css";

import Hero from "./components/Hero";
import Presentacion from "./components/Presentacion";
import Platos from "./components/Platos";
import Invitacion from "./components/Invitacion";

// Se regenera sola cada 30 s (y al instante cuando el admin guarda un cambio)
export const revalidate = 30;

export const metadata = {
  title: "Gastronomía de Celendín",
  description:
    "Conoce los platos típicos, productos regionales y dulces tradicionales de Celendín y Cajamarca.",
  keywords: [
    "gastronomía de Celendín",
    "comida típica de Celendín",
    "platos típicos de Celendín",
    "gastronomía cajamarquina",
    "caldo verde",
    "cuy frito",
    "chicharrón con mote",
    "humitas y tamales",
    "quesillo con miel",
    "manjar blanco y rosquitas",
  ],
  alternates: { canonical: "/gastronomia" },
  openGraph: {
    title: "Gastronomía de Celendín",
    description:
      "Conoce los platos típicos, productos regionales y dulces tradicionales de Celendín y Cajamarca.",
    url: "/gastronomia",
    images: [
      {
        url: "/images/gastronomia/caldo verde.jpg",
        alt: "Gastronomía tradicional de Celendín",
      },
    ],
  },
  twitter: {
    title: "Gastronomía de Celendín",
    description:
      "Conoce los platos típicos, productos regionales y dulces tradicionales de Celendín y Cajamarca.",
    images: ["/images/gastronomia/caldo verde.jpg"],
  },
};

export default function GastronomiaPage() {
  return (
    <main className={styles.pagina}>
      <Hero />
      <Presentacion />
      <Platos />
      <Invitacion />
    </main>
  );
}
