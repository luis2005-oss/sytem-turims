"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiAdmin } from "@/lib/apiAdmin";
import { revalidarContenido } from "../acciones";
import styles from "./contenido.module.css";

function recortar(texto, largo = 110) {
  if (!texto) return "";
  return texto.length > largo ? `${texto.slice(0, largo).trimEnd()}…` : texto;
}

export default function ListaContenido({ recurso, items }) {
  const router = useRouter();
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState("");

  async function ejecutar(ruta, opciones) {
    setError("");
    setOcupado(true);
    const respuesta = await apiAdmin(ruta, opciones);

    if (respuesta.status === 401) {
      window.location.assign("/admin/login");
      return;
    }
    if (!respuesta.ok) {
      setError(respuesta.datos.error ?? "No se pudo completar la acción.");
      setOcupado(false);
      return;
    }

    await revalidarContenido(recurso.clave);
    router.refresh();
    setOcupado(false);
  }

  const mover = (id, direccion) =>
    ejecutar(`/api/admin/secciones/${recurso.clave}/${id}/mover`, {
      metodo: "POST",
      cuerpo: { direccion },
    });

  function eliminar(item) {
    const nombre = item[recurso.campoTitulo];
    if (!window.confirm(`¿Eliminar "${recortar(nombre, 60)}"?\n\nEsta acción no se puede deshacer.`)) {
      return;
    }
    ejecutar(`/api/admin/secciones/${recurso.clave}/${item.id}`, { metodo: "DELETE" });
  }

  if (items.length === 0) {
    return (
      <div className={styles.vacio}>
        <p>Todavía no hay elementos en esta sección.</p>
        <Link href={`/admin/secciones/${recurso.clave}/nuevo`} className={styles.botonPrimario}>
          Agregar el primero
        </Link>
      </div>
    );
  }

  return (
    <>
      {error && (
        <p className={styles.errorGeneral} role="alert">
          {error}
        </p>
      )}

      <ul className={styles.filas}>
        {items.map((item, indice) => {
          const titulo = item[recurso.campoTitulo];
          const subtitulo = recurso.campoSubtitulo ? item[recurso.campoSubtitulo] : "";
          const imagen = recurso.campoImagen ? item[recurso.campoImagen] : "";

          return (
            <li className={styles.fila} key={item.id}>
              <span className={styles.filaNumero}>{indice + 1}</span>

              {recurso.campoImagen && (
                <div className={styles.miniatura}>
                  {imagen && (
                    // eslint-disable-next-line @next/next/no-img-element -- miniatura del panel
                    <img
                      src={imagen}
                      alt=""
                      onError={(evento) => {
                        evento.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                </div>
              )}

              <div className={styles.filaTexto}>
                <strong>{recortar(titulo, 90)}</strong>
                {subtitulo && subtitulo !== titulo && <span>{recortar(subtitulo)}</span>}
              </div>

              <div className={styles.filaAcciones}>
                <button
                  type="button"
                  onClick={() => mover(item.id, "arriba")}
                  disabled={ocupado || indice === 0}
                  aria-label={`Subir ${recortar(titulo, 40)}`}
                  title="Subir"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => mover(item.id, "abajo")}
                  disabled={ocupado || indice === items.length - 1}
                  aria-label={`Bajar ${recortar(titulo, 40)}`}
                  title="Bajar"
                >
                  ↓
                </button>
                <Link
                  href={`/admin/secciones/${recurso.clave}/${item.id}`}
                  className={styles.botonEditar}
                  aria-label={`Editar ${recortar(titulo, 40)}`}
                >
                  Editar
                </Link>
                <button
                  type="button"
                  className={styles.botonPeligro}
                  onClick={() => eliminar(item)}
                  disabled={ocupado}
                  aria-label={`Eliminar ${recortar(titulo, 40)}`}
                >
                  Eliminar
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
