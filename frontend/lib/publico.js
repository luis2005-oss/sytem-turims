// Lectura del contenido público (solo componentes de servidor).
//
// - Se guarda en caché 30 s y se actualiza solo: navegar entre secciones es instantáneo
//   y no se consulta la base de datos en cada visita.
// - Cuando el admin guarda un cambio, el panel invalida el caché (etiqueta "contenido")
//   y el cambio se ve de inmediato.
// - Si el backend no responde en 3 s se usa el contenido de respaldo, así la página
//   nunca se queda esperando.
const BACKEND_URL =
  process.env.BACKEND_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:4000");

export const SEGUNDOS_CACHE = 30;
export const ETIQUETA_CONTENIDO = "contenido";

/** Devuelve el JSON de la ruta pública o null si falla. */
export async function obtenerPublico(ruta) {
  try {
    const respuesta = await fetch(`${BACKEND_URL}${ruta}`, {
      next: { revalidate: SEGUNDOS_CACHE, tags: [ETIQUETA_CONTENIDO] },
      signal: AbortSignal.timeout(3000),
    });
    if (!respuesta.ok) return null;
    return await respuesta.json();
  } catch {
    return null;
  }
}
