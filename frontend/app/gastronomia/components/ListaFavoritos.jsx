"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { platos } from "../data/platosdata";
import { useFavoritos } from "../hooks/useFavoritos";
import BotonFavorito from "./BotonFavorito";
import styles from "./ListaFavoritos.module.css";

const esRemota = (src) => /^https?:\/\//.test(String(src || ""));

export default function ListaFavoritos() {
  const { favoritos } = useFavoritos();
  const [platosPublicados, setPlatosPublicados] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      try {
        const respuesta = await fetch("/api/public/contenido/recetas", {
          cache: "no-store",
        });
        if (!respuesta.ok) return;
        const contenido = await respuesta.json();
        setPlatosPublicados(Array.isArray(contenido.data) ? contenido.data : []);
      } catch {
        setPlatosPublicados([]);
      }
    };

    cargar();
  }, []);

  const publicadosNormalizados = platosPublicados.map((plato) => ({
    ...plato,
    slug: plato.slug,
    imagen:
      plato.imagenUrl ||
      plato.imagen ||
      "/images/gastronomia/caldo verde.jpg",
  }));
  const catalogo = [
    ...platos,
    ...publicadosNormalizados.filter(
      (publicado) => !platos.some((local) => local.slug === publicado.slug),
    ),
  ];
  const lista = catalogo.filter((plato) => favoritos.includes(plato.slug));

  return (
    <main className={styles.pagina}>
      <div className={styles.contenedor}>
        <header className={styles.encabezado}>
          <span>Tu colección</span>
          <h1 className={styles.titulo}>Mis recetas favoritas</h1>
          <p>Las recetas que guardaste para volver a prepararlas.</p>
        </header>

        {lista.length === 0 ? (
          <div className={styles.vacio}>
            <p>Aún no tienes recetas favoritas.</p>
            <Link href="/gastronomia" className={styles.botonReceta}>
              Explorar platos
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {lista.map((plato) => (
              <article className={styles.tarjeta} key={plato.slug}>
                <div className={styles.imagenContenedor}>
                  <Image
                    src={plato.imagen}
                    alt={plato.nombre}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={styles.imagen}
                    unoptimized={esRemota(plato.imagen)}
                  />
                  <BotonFavorito slug={plato.slug} variante="icono" />
                </div>

                <div className={styles.contenido}>
                  <h2>{plato.nombre}</h2>
                  {plato.lugar && (
                    <p className={styles.lugar}>📍 {plato.lugar}</p>
                  )}
                  <Link
                    href={`/gastronomia/${plato.slug}`}
                    className={styles.botonReceta}
                  >
                    Ver receta
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className={styles.volver}>
          <Link href="/gastronomia" className={styles.botonVolver}>
            ← Volver a la gastronomía
          </Link>
        </div>
      </div>
    </main>
  );
}