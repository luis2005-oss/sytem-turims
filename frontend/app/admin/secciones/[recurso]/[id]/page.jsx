import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { obtenerAdmin, obtenerEsquemas, pedirAdmin } from "@/lib/admin";
import FormularioContenido from "@/app/admin/componentes/FormularioContenido";
import adminStyles from "@/app/admin/admin.module.css";
import styles from "@/app/admin/componentes/contenido.module.css";

export const metadata = {
  title: "Editar | Administración",
  robots: { index: false, follow: false },
};

export default async function EditarPage({ params }) {
  const admin = await obtenerAdmin();
  if (!admin) redirect("/admin/login");

  const { recurso: clave, id } = await params;
  const recurso = (await obtenerEsquemas())?.find((r) => r.clave === clave);
  if (!recurso || !/^\d+$/.test(id)) notFound();

  const datos = await pedirAdmin(`/api/public/secciones/${clave}/${id}`);
  if (!datos?.item) notFound();

  return (
    <main className={adminStyles.pagina}>
      <div className={styles.contenedor}>
        <section className={styles.tarjeta}>
          <Link href={`/admin/secciones/${clave}`} className={styles.migas}>
            ← Volver a {recurso.etiqueta.toLowerCase()}
          </Link>

          <header className={styles.cabecera}>
            <div>
              <span className={styles.etiqueta}>{recurso.seccion}</span>
              <h1>Editar {recurso.singular}</h1>
              <p>Los campos con * son obligatorios.</p>
            </div>
          </header>

          {/* key: si cambias de elemento, el formulario se reinicia con sus datos */}
          <FormularioContenido recurso={recurso} item={datos.item} key={datos.item.id} />
        </section>
      </div>
    </main>
  );
}
