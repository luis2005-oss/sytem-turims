import { notFound } from "next/navigation";
import Receta from "../components/Receta";
import { platos as listaPlatos } from "../data/platosdata";
import { obtenerPublico } from "@/lib/publico";

// Se regenera sola cada 30 s (y al instante cuando el admin guarda un cambio)
export const revalidate = 30;

// Los platos no traen "slug" en sus datos, así que se genera a partir del
// nombre: "Caldo Verde" -> "caldo-verde" (URL: /gastronomia/caldo-verde)
function crearSlug(texto) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const platos = listaPlatos.map((plato) => ({
  ...plato,
  slug: crearSlug(plato.nombre),
}));

export function generateStaticParams() {
  return platos.map((plato) => ({ slug: plato.slug }));
}

export default async function RecetaPage({ params }) {
  const { slug } = await params;
  const indice = platos.findIndex((p) => p.slug === slug);
  let plato = indice >= 0 ? platos[indice] : null;
  let registroNoDisponible = false;

  const lista = await obtenerPublico("/api/public/contenido/recetas");
  if (lista && lista.total > 0) {
    const detalle = await obtenerPublico(
      `/api/public/contenido/recetas/${encodeURIComponent(slug)}`,
    );
    const registro = detalle?.data;
    if (!registro) {
      registroNoDisponible = true;
    } else {
      plato = {
        ...registro,
        imagen: registro.imagenUrl || "/images/gastronomia/caldo verde.jpg",
        ingredientes: Array.isArray(registro.ingredientes)
          ? registro.ingredientes
          : [],
        preparacion: Array.isArray(registro.preparacion)
          ? registro.preparacion
          : [],
      };
    }
  }

  if (registroNoDisponible || !plato) notFound();

  const anterior =
    indice >= 0 ? platos[(indice - 1 + platos.length) % platos.length] : plato;
  const siguiente = indice >= 0 ? platos[(indice + 1) % platos.length] : plato;
  return <Receta plato={plato} anterior={anterior} siguiente={siguiente} />;
}
