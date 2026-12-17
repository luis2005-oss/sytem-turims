import styles from "./fiestas.module.css";
import ContenidoPublicado from "../../components/ContenidoPublicado";

import Hero from "./components/hero";
import Introduccion from "./components/Introduccion";
import Actividades from "./components/Actividades";
import Timeline from "./components/TimeLine";
import Cta from "./components/Cta";

// Se regenera sola cada 30 s (y al instante cuando el admin guarda un cambio)
export const revalidate = 30;

export const metadata = {
  title: "Fiestas Patronales de Celendín",
  description:
    "Conoce las tradiciones, actividades religiosas y celebraciones culturales de las Fiestas Patronales de Celendín.",
  keywords: [
    "fiestas de Celendín",
    "fiestas patronales de Celendín",
    "Virgen del Carmen Celendín",
    "Carnaval de Celendín",
    "aniversario de Celendín",
    "tradiciones de Celendín",
    "ferias artesanales de Celendín",
    "celebraciones culturales en Cajamarca",
  ],
  alternates: { canonical: "/fiestas" },
  openGraph: {
    title: "Fiestas Patronales de Celendín",
    description:
      "Conoce las tradiciones, actividades religiosas y celebraciones culturales de las Fiestas Patronales de Celendín.",
    url: "/fiestas",
    images: [
      { url: "/images/portadas/fiestas-portada.jpg", alt: "Fiestas de Celendín" },
    ],
  },
  twitter: {
    title: "Fiestas Patronales de Celendín",
    description:
      "Conoce las tradiciones, actividades religiosas y celebraciones culturales de las Fiestas Patronales de Celendín.",
    images: ["/images/portadas/fiestas-portada.jpg"],
  },
};

export default function FiestasPage() {
  return (
    <main className={styles.page}>
      <Hero />
      <Introduccion />
      <Actividades />
      <Timeline />
      <Cta />
      <ContenidoPublicado
        tipo="fiestas"
        titulo="Más celebraciones y tradiciones"
      />
    </main>
  );
}
