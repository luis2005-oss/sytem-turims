import Image from "next/image";
import styles from "./DetallesCelendin.module.css";
import { detalles } from "./data/homeData";

export default function DetallesCelendin() {
  return (
    <section className={styles.detalles} aria-labelledby="detalles-titulo">
      <div className={styles.contenedor}>
        <div className={styles.texto}>
          <span className={styles.etiqueta}>{detalles.etiqueta}</span>

          <h2 id="detalles-titulo">{detalles.titulo}</h2>

          {detalles.parrafos.map((parrafo) => (
            <p key={parrafo}>{parrafo}</p>
          ))}

          <ul className={styles.destacados}>
            {detalles.destacados.map((dato) => (
              <li key={dato.texto}>
                <strong>{dato.valor}</strong>
                <span>{dato.texto}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.imagenes}>
          {detalles.imagenes.map((imagen, indice) => (
            <figure
              key={imagen.src}
              className={
                indice === 0 ? styles.imagenGrande : styles.imagenPequena
              }
            >
              <Image
                src={imagen.src}
                alt={imagen.alt}
                fill
                sizes="(max-width: 900px) 90vw, 40vw"
                className={styles.foto}
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
