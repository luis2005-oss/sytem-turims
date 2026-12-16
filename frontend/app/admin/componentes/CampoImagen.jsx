"use client";

import { useRef, useState } from "react";
import { subirImagen } from "@/lib/apiAdmin";
import styles from "./contenido.module.css";

export default function CampoImagen({ id, valor, onChange, error }) {
  const selectorArchivo = useRef(null);
  const [subiendo, setSubiendo] = useState(false);
  const [mensaje, setMensaje] = useState("");

  async function alElegirArchivo(evento) {
    const archivo = evento.target.files?.[0];
    evento.target.value = ""; // permite volver a elegir el mismo archivo
    if (!archivo) return;

    setMensaje("");
    setSubiendo(true);
    try {
      onChange(await subirImagen(archivo));
    } catch (fallo) {
      setMensaje(fallo.message);
    } finally {
      setSubiendo(false);
    }
  }

  return (
    <div className={styles.campoImagen}>
      <div className={styles.vistaPrevia}>
        {valor ? (
          // eslint-disable-next-line @next/next/no-img-element -- vista previa del panel, no necesita optimización
          <img
            key={valor}
            src={valor}
            alt="Vista previa de la imagen"
            onError={(evento) => {
              evento.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span>Sin imagen</span>
        )}
      </div>

      <div className={styles.imagenControles}>
        <input
          id={id}
          type="text"
          value={valor}
          onChange={(evento) => onChange(evento.target.value)}
          placeholder="Sube una foto o escribe una ruta como /images/..."
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />

        <button
          type="button"
          className={styles.botonSecundario}
          onClick={() => selectorArchivo.current?.click()}
          disabled={subiendo}
        >
          {subiendo ? "Subiendo…" : "Subir foto"}
        </button>

        <input
          ref={selectorArchivo}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={alElegirArchivo}
          hidden
        />
      </div>

      {mensaje && (
        <p className={styles.errorCampo} role="alert">
          {mensaje}
        </p>
      )}
    </div>
  );
}
