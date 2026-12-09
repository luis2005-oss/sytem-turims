import Link from "next/link";
import { redirect } from "next/navigation";
import { obtenerAdmin, obtenerEsquemas } from "@/lib/admin";
import BotonSalir from "@/app/admin/BotonSalir";
import adminStyles from "@/app/admin/admin.module.css";
import styles from "@/app/admin/componentes/contenido.module.css";

export const metadata = {
  title: "Secciones de la web | Administración",
  robots: { index: false, follow: false },
};

// Agrupa los recursos por sección de la web (Gastronomía, Turismo, Fiestas, Historia)
function agruparPorSeccion(recursos) {
  const secciones = new Map();
  for (const recurso of recursos) {
    if (!secciones.has(recurso.seccion)) secciones.set(recurso.seccion, []);
    secciones.get(recurso.seccion).push(recurso);
  }
  return [...secciones.entries()];
}

export default async function AdminPage() {
  // Verificación real contra el backend (el proxy solo revisa que haya cookie)
  const admin = await obtenerAdmin();
  if (!admin) redirect("/admin/login");

  const recursos = await obtenerEsquemas();

  return (
    <main className={adminStyles.pagina}>
      <div className={styles.contenedor}>
        <section className={styles.tarjeta}>
          <header className={styles.cabecera}>
            <div>
              <Link href="/admin" className={styles.migas}>← Volver al panel</Link>
              <br />
              <span className={styles.etiqueta}>Panel de administración</span>
              <h1>Secciones de la web</h1>
              <p>Edita los textos, fotos y el orden de las secciones fijas de cada página. Los cambios se ven al instante.</p>
            </div>
          </header>

          {recursos ? (
            <div className={styles.secciones}>
              {agruparPorSeccion(recursos).map(([seccion, lista]) => (
                <section className={styles.seccion} key={seccion}>
                  <h2>{seccion}</h2>
                  <div className={styles.seccionGrid}>
                    {lista.map((recurso) => (
                      <Link
                        href={`/admin/secciones/${recurso.clave}`}
                        className={styles.seccionEnlace}
                        key={recurso.clave}
                      >
                        <strong>{recurso.etiqueta}</strong>
                        <span>{recurso.descripcion}</span>
                        <em>
                          {recurso.total} {recurso.total === 1 ? "elemento" : "elementos"} · Gestionar →
                        </em>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <p className={styles.errorGeneral} role="alert">
              No se pudo cargar el contenido desde el backend. Revisa que esté
              encendido y vuelve a intentar.
            </p>
          )}

          <div className={styles.salirFila}>
            <p className={adminStyles.sesion}>Sesión iniciada como {admin.email}.</p>
            <BotonSalir />
          </div>
        </section>
      </div>
    </main>
  );
}
