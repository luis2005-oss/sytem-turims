"use server";

import { revalidatePath } from "next/cache";
import { obtenerAdmin } from "@/lib/admin";

// Páginas públicas que muestran cada tipo de contenido.
const PAGINAS = {
  experiencias: ["/turismo"],
  consejos: ["/turismo"],
  momentos: ["/fiestas"],
  "historia-secciones": ["/historia"],
  "linea-tiempo": ["/historia"],
  cultura: ["/historia"],
};

/**
 * Después de crear, editar, borrar o reordenar, el panel llama a esto para que
 * la web pública se regenere ya y no espere a la caché. Solo lo puede usar un admin.
 */
export async function revalidarContenido(recurso) {
  const admin = await obtenerAdmin();
  if (!admin) return { ok: false };

  for (const pagina of Object.hasOwn(PAGINAS, recurso)
    ? PAGINAS[recurso]
    : []) {
    revalidatePath(pagina);
  }
  return { ok: true };
}
