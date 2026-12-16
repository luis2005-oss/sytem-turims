"use server";

import { updateTag } from "next/cache";
import { obtenerAdmin } from "@/lib/admin";

// El panel la llama después de guardar, ocultar o eliminar algo.
// Así las páginas públicas (que se guardan en caché para ir rápido) muestran el cambio al instante.
export async function revalidarPublico() {
  if (!(await obtenerAdmin())) return;
  updateTag("contenido");
}
