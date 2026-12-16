import Image from "next/image";
import styles from "./page.module.css";
import DetallesCelendin from "./home/DetallesCelendin";
import PorQueVisitar from "./home/PorQueVisitar";
import DatosRapidos from "./home/DatosRapidos";

export default function Home() {
  return (
    <main>
      <div className={styles.main}>
        {/* Foto de fondo optimizada (WebP, tamaño según la pantalla y carga prioritaria) */}
        <Image
          src="/fondocelendin.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.fondo}
        />
        <div className={styles.hero}>
          <span className={styles.subtitulo}>BIENVENIDOS A</span>
          <h1> Celendín</h1>
          <div className={styles.linea}></div>
          <p>Donde la naturaleza y la tradición se encuentran.</p>
        </div>
      </div>

      <DetallesCelendin />
      <PorQueVisitar />
      <DatosRapidos />
    </main>
  );
}
