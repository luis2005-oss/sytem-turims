"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./DatosRapidos.module.css";
import { datosRapidos } from "./data/homeData";

export default function DatosRapidos() {
  const [indiceActivo, setIndiceActivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const cantidad = datosRapidos.items.length;

  useEffect(() => {
    if (pausado || cantidad < 2) return undefined;

    const intervalo = window.setInterval(() => {
      setIndiceActivo((indice) => (indice + 1) % cantidad);
    }, 5000);

    return () => window.clearInterval(intervalo);
  }, [cantidad, pausado]);

  const mostrarDato = (indice) => {
    setIndiceActivo((indice + cantidad) % cantidad);
  };

  return (
    <section className={styles.datos} aria-labelledby="datos-titulo">
      <div className={styles.contenedor}>
        <header className={styles.encabezado}>
          <span className={styles.etiqueta}>{datosRapidos.etiqueta}</span>
          <h2 id="datos-titulo">{datosRapidos.titulo}</h2>
          <p>{datosRapidos.descripcion}</p>
        </header>

        <div
          className={styles.carrusel}
          role="group"
          aria-roledescription="carrusel"
          aria-label="Datos rápidos de Celendín"
        >
          <div className={styles.escenario}>
            {[-1, 0, 1].map((desplazamiento) => {
              const indice =
                (indiceActivo + desplazamiento + cantidad) % cantidad;
              const tarjeta = datosRapidos.items[indice];
              const IconoTarjeta = tarjeta.icono;
              const clasePosicion =
                desplazamiento === 0
                  ? styles.tarjetaActiva
                  : desplazamiento < 0
                    ? styles.tarjetaAnterior
                    : styles.tarjetaSiguiente;

              return (
                <article
                  className={`${styles.tarjeta} ${clasePosicion}`}
                  key={tarjeta.etiqueta}
                  role="group"
                  aria-roledescription="diapositiva"
                  aria-label={`${indice + 1} de ${cantidad}: ${tarjeta.etiqueta}`}
                  aria-hidden={desplazamiento === 0 ? undefined : true}
                >
                  <Image
                    className={styles.imagenTarjeta}
                    src={tarjeta.imagen}
                    alt=""
                    fill
                    sizes="(max-width: 600px) 82vw, 608px"
                    aria-hidden="true"
                  />
                  <span className={styles.icono} aria-hidden="true">
                    <IconoTarjeta size={44} strokeWidth={1.75} />
                  </span>
                  <dl className={styles.contenidoTarjeta}>
                    <dt>{tarjeta.etiqueta}</dt>
                    <dd>
                      <strong>{tarjeta.valor}</strong>
                      <span>{tarjeta.unidad}</span>
                    </dd>
                  </dl>
                </article>
              );
            })}
          </div>

          {cantidad > 1 && (
            <div className={styles.controles}>
              <button
                className={styles.botonNavegacion}
                type="button"
                onClick={() => mostrarDato(indiceActivo - 1)}
                aria-label="Mostrar dato anterior"
              >
                ‹
              </button>
              <div
                className={styles.indicadores}
                role="group"
                aria-label="Seleccionar dato"
              >
                {datosRapidos.items.map((item, indice) => (
                  <button
                    className={`${styles.indicador} ${
                      indice === indiceActivo ? styles.indicadorActivo : ""
                    }`}
                    key={item.etiqueta}
                    type="button"
                    onClick={() => mostrarDato(indice)}
                    aria-label={`Mostrar dato ${indice + 1}: ${item.etiqueta}`}
                    aria-current={indice === indiceActivo ? "true" : undefined}
                  />
                ))}
              </div>
              <button
                className={styles.botonNavegacion}
                type="button"
                onClick={() => mostrarDato(indiceActivo + 1)}
                aria-label="Mostrar dato siguiente"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
