import Image from "next/image";
import styles from "./Actividades.module.css";
import { actividades as actividadesRespaldo } from "../data/actividadesData";

const BACKEND_URL =
  process.env.BACKEND_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:4000");
const IMAGEN_POR_DEFECTO = "/images/fiestas/fiestaspatronales.jpg";

// Las tarjetas son las fiestas que el administrador publica en el panel (módulo Fiestas).
// Mientras no haya ninguna publicada, se muestran las tarjetas originales de la web.
async function obtenerFiestas() {
  try {
    const respuesta = await fetch(
      `${BACKEND_URL}/api/public/contenido/fiestas`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!respuesta.ok) return null;
    const { data = [] } = await respuesta.json();
    if (data.length === 0) return null;
    return data
      .slice()
      .sort((a, b) => a.id - b.id)
      .map((fiesta) => ({
        id: fiesta.id,
        titulo: fiesta.nombre,
        descripcion: fiesta.descripcion,
        imagen: fiesta.imagenUrl || IMAGEN_POR_DEFECTO,
        detalle: [fiesta.fecha, fiesta.lugar].filter(Boolean).join(" · "),
      }));
  } catch {
    return null;
  }
}

export default async function Actividades() {
  const fiestas = await obtenerFiestas();
  const actividades = fiestas ?? actividadesRespaldo;

  return (
    <section className={styles.activitiesSection}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>Vive la experiencia</span>

          <h2>Fiestas tradicionales de Celendín</h2>

          <p>
            Conoce algunas de las actividades religiosas, culturales y
            tradicionales que forman parte de las fiestas.
          </p>
        </div>

        <div className={styles.activitiesGrid}>
          {actividades.map((actividad, indice) => (
            <article
              className={styles.activityCard}
              key={actividad.id ?? actividad.titulo}
            >
              <div className={styles.activityImage}>
                <Image
                  src={actividad.imagen}
                  alt={actividad.titulo}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.coverImage}
                  unoptimized
                />
              </div>

              <div className={styles.activityContent}>
                <div className={styles.activityTop}>
                  <span className={styles.activityNumber}>
                    {actividad.numero ?? String(indice + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{actividad.titulo}</h3>

                {actividad.detalle && (
                  <p className={styles.activityMeta}>{actividad.detalle}</p>
                )}

                <p>{actividad.descripcion}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
