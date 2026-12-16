import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css";
import { descripcion, editores, enlaces, frase, ubicacion } from "./footerData";

export default function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.contenedor}>
        <div className={styles.marca}>
          <Link href="/" className={styles.logo} aria-label="Ir al inicio">
            <Image
              src="/images/logo/logocelendin.png"
              alt="Logo Turismo Celendín"
              width={150}
              height={115}
              className={styles.logoImagen}
            />
          </Link>

          <p>{descripcion}</p>
        </div>

        <nav className={styles.columna} aria-label="Explora el sitio">
          <h2>Explora</h2>
          <ul>
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <Link href={enlace.href}>{enlace.nombre}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.columna}>
          <h2>Ubicación</h2>
          <dl className={styles.ubicacion}>
            {ubicacion.map((dato) => (
              <div key={dato.etiqueta}>
                <dt>{dato.etiqueta}</dt>
                <dd>{dato.valor}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.columna}>
          <h2>Editores de la web</h2>
          <ul>
            {editores.map((editor) => (
              <li key={editor.nombre}>
                {editor.usuario ? (
                  <a
                    href={`https://github.com/${editor.usuario}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {editor.nombre}
                  </a>
                ) : (
                  <span className={styles.editor}>{editor.nombre}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.inferiorContenedor}>
        <div className={styles.inferior}>
          <p>© {anio} Turismo Celendín. Todos los derechos reservados.</p>
          <p className={styles.frase}>{frase}</p>
        </div>
      </div>
    </footer>
  );
}
