import Link from "next/link";
import styles from "./PorQueVisitar.module.css";
import { motivos } from "./data/homeData";

export default function PorQueVisitar() {
  return (
    <section className={styles.motivos} aria-labelledby="motivos-titulo">
      <div className={styles.contenedor}>
        <header className={styles.encabezado}>
          <span className={styles.etiqueta}>{motivos.etiqueta}</span>
          <h2 id="motivos-titulo">{motivos.titulo}</h2>
          <p>{motivos.descripcion}</p>
        </header>

        <ul className={styles.grid}>
          {motivos.items.map((motivo) => {
            const Icono = motivo.icono;

            return (
              <li key={motivo.titulo}>
                <article className={styles.tarjeta}>
                  <span className={styles.icono} aria-hidden="true">
                    <Icono size={28} strokeWidth={1.8} />
                  </span>

                  <h3>{motivo.titulo}</h3>
                  <p>{motivo.texto}</p>

                  <Link href={motivo.enlace} className={styles.enlace}>
                    {motivo.enlaceTexto}
                    <span aria-hidden="true"> →</span>
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
