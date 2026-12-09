import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { obtenerAdmin, obtenerEsquemas, pedirAdmin } from "@/lib/admin";
import ListaContenido from "@/app/admin/componentes/ListaContenido";
import adminStyles from "@/app/admin/admin.module.css";
import styles from "@/app/admin/componentes/contenido.module.css";

export const metadata = {
  title: "Gestionar contenido | Administración",
  robots: { index: false, follow: false },
};

export default async function ListaPage({ params }) {
  const admin = await obtenerAdmin();
  if (!admin) redirect("/admin/login");

  const { recurso: clave } = await params;
  const esquemas = await obtenerEsquemas();

  if (!esquemas) {
    return (
      <main className={adminStyles.pagina}>
        <div className={styles.contenedor}>
          <section className={styles.tarjeta}>
            <Link href="/admin/secciones" className={styles.migas}>← Volver a secciones</Link>
            <p className={styles.errorGeneral} role="alert">
              No se pudo conectar con el backend. Revisa que esté encendido y recarga la página.
            </p>
          </section>
        </div>
      </main>
    );
  }

  const recurso = esquemas.find((r) => r.clave === clave);
  if (!recurso) notFound();

  const datos = await pedirAdmin(`/api/public/secciones/${clave}`);
  const items = datos?.items ?? [];

  return (
    <main className={adminStyles.pagina}>
      <div className={styles.contenedor}>
        <section className={styles.tarjeta}>
          <Link href="/admin/secciones" className={styles.migas}>← Volver a secciones</Link>

          <header className={styles.cabecera}>
            <div>
              <span className={styles.etiqueta}>{recurso.seccion}</span>
              <h1>{recurso.etiqueta}</h1>
              <p>{recurso.descripcion}</p>
            </div>

            <div className={styles.cabeceraAcciones}>
              <a
                href={recurso.publico}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.botonSecundario}
              >
                Ver en la web ↗
              </a>
              <Link href={`/admin/secciones/${clave}/nuevo`} className={styles.botonPrimario}>
                + Agregar {recurso.singular}
              </Link>
            </div>
          </header>

          <ListaContenido recurso={recurso} items={items} />
        </section>
      </div>
    </main>
  );
}
