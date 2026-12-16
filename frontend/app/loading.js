import styles from "./loading.module.css";

// Se muestra al instante mientras carga una página nueva, así el sitio responde al hacer clic.
export default function Loading() {
  return (
    <div className={styles.cargando} role="status" aria-live="polite">
      <span className={styles.barra} aria-hidden="true" />
      <span className={styles.oculto}>Cargando…</span>

      <div className={styles.hero} aria-hidden="true" />
      <div className={styles.contenido} aria-hidden="true">
        <span className={styles.linea} style={{ width: "38%" }} />
        <span className={styles.linea} style={{ width: "72%" }} />
        <span className={styles.linea} style={{ width: "64%" }} />
      </div>
    </div>
  );
}
