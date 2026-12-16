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
