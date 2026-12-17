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

export async function generateMetadata({ params }) {
  const { slug } = await params;
  let plato = platos.find((item) => item.slug === slug);

  const lista = await obtenerPublico("/api/public/contenido/recetas");
  if (lista && lista.total > 0) {
    const detalle = await obtenerPublico(
      `/api/public/contenido/recetas/${encodeURIComponent(slug)}`,
    );
    if (detalle?.data) plato = detalle.data;
  }

  if (!plato) {
    return {
      title: "Receta no encontrada",
      robots: { index: false, follow: false },
    };
  }

  const title = `Receta de ${plato.nombre}`;
  const description =
    plato.descripcion || `Conoce cómo preparar ${plato.nombre}, un sabor de Celendín.`;
  const canonical = `/gastronomia/${slug}`;
  const image = plato.imagenUrl || plato.imagen || "/images/gastronomia/caldo verde.jpg";

  return {
    title,
    description,
    keywords: [
      plato.nombre,
      `receta de ${plato.nombre}`,
      `${plato.nombre} de Celendín`,
      "comida típica de Celendín",
      "gastronomía de Celendín",
    ],
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
      images: [{ url: image, alt: plato.nombre }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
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
        slug: registro.slug || slug,
        imagen: registro.imagenUrl || "/images/gastronomia/caldo verde.jpg",
        tiempo:
          registro.tiempoPreparacion ||
          registro.tiempo ||
          "Tiempo no especificado",
        porciones:
          typeof registro.porciones === "number"
            ? `${registro.porciones} porciones`
            : registro.porciones || "Porciones no especificadas",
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
