import { platos } from "./gastronomia/data/platosdata";
import { obtenerPublico } from "@/lib/publico";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 300;

const paginas = [
  "",
  "/turismo",
  "/historia",
  "/fiestas",
  "/gastronomia",
];

export default async function sitemap() {
  const contenido = await obtenerPublico("/api/public/contenido/recetas");
  const slugsPublicados = (contenido?.data || [])
    .map((registro) => registro.slug)
    .filter((slug) => typeof slug === "string" && slug.length > 0);
  const slugsRecetas = new Set([
    ...platos.map((plato) => plato.slug),
    ...slugsPublicados,
  ]);

  const paginasPrincipales = paginas.map((ruta) => ({
    url: `${SITE_URL}${ruta}`,
  }));
  const recetas = [...slugsRecetas].map((slug) => ({
    url: `${SITE_URL}/gastronomia/${slug}`,
  }));

  return [...paginasPrincipales, ...recetas];
}
