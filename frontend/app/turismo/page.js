import styles from "./turismo.module.css";
import Hero from "./components/Hero";
import Presentacion from "./components/Presentacion";
import Lugares from "./components/Lugares";
import Consejos from "./components/Consejos";
import Cta from "./components/Cta";

export const revalidate = 30;

export const metadata = {
  title: "Lugares turísticos de Celendín",
  description:
    "Explora plazas, iglesias, miradores, cascadas, montañas y paisajes turísticos de Celendín, Cajamarca.",
  keywords: [
    "lugares turísticos de Celendín",
    "qué visitar en Celendín",
    "turismo en Celendín Cajamarca",
    "Plaza de Armas de Celendín",
    "Iglesia Virgen del Carmen Celendín",
    "Mirador San Isidro Celendín",
    "Cerro Jelij",
    "Cascada La Novia Celendín",
    "Langascocha Celendín",
  ],
  alternates: { canonical: "/turismo" },
  openGraph: {
    title: "Lugares turísticos de Celendín",
    description:
      "Explora plazas, iglesias, miradores, cascadas, montañas y paisajes turísticos de Celendín, Cajamarca.",
    url: "/turismo",
    images: [
      { url: "/images/portadas/portadaTurismo.jpg", alt: "Turismo en Celendín" },
    ],
  },
  twitter: {
    title: "Lugares turísticos de Celendín",
    description:
      "Explora plazas, iglesias, miradores, cascadas, montañas y paisajes turísticos de Celendín, Cajamarca.",
    images: ["/images/portadas/portadaTurismo.jpg"],
  },
};

export default function Turismo() {
  return (
    <main className={styles.page}>
      <Hero />
      <Presentacion />
      <Lugares />
      <Consejos />
      <Cta />
    </main>
  );
}
