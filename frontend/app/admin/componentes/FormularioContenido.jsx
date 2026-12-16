"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiAdmin } from "@/lib/apiAdmin";
import { revalidarContenido } from "../acciones";
import CampoImagen from "./CampoImagen";
import CampoLista from "./CampoLista";
import styles from "./contenido.module.css";

function valoresIniciales(recurso, item) {
  const valores = {};
  for (const campo of recurso.campos) {
    valores[campo.nombre] =
      item?.[campo.nombre] ?? (campo.tipo === "lista" ? [""] : "");
  }
  return valores;
}

// Un solo formulario para todos los tipos de contenido: se arma con los
// campos que define el backend (backend/src/config/recursos.js).
export default function FormularioContenido({ recurso, item }) {
  const router = useRouter();
  const [valores, setValores] = useState(() => valoresIniciales(recurso, item));
  const [errores, setErrores] = useState({});
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (nombre, valor) => {
    setValores((actuales) => ({ ...actuales, [nombre]: valor }));
    // El aviso de ese campo ya no aplica mientras lo corrige
    setErrores((actuales) => {
      if (!actuales[nombre]) return actuales;
      const { [nombre]: _quitado, ...resto } = actuales;
      return resto;
    });
  };

  async function enviar(evento) {
    evento.preventDefault();
    setError("");
    setErrores({});
    setEnviando(true);

    const ruta = item
      ? `/api/admin/secciones/${recurso.clave}/${item.id}`
      : `/api/admin/secciones/${recurso.clave}`;
    const respuesta = await apiAdmin(ruta, {
      metodo: item ? "PUT" : "POST",
      cuerpo: valores,
    });

    if (respuesta.status === 401) {
      window.location.assign("/admin/login");
      return;
    }

    if (!respuesta.ok) {
      setErrores(respuesta.datos.errores ?? {});
      setError(respuesta.datos.error ?? "No se pudo guardar.");
      setEnviando(false);
      return;
    }

    // La web pública se regenera con el cambio
    await revalidarContenido(recurso.clave);
    router.push(`/admin/secciones/${recurso.clave}`);
    router.refresh();
  }

  return (
    <form onSubmit={enviar} className={styles.formulario} noValidate>
      {recurso.campos.map((campo) => {
        const id = `campo-${campo.nombre}`;
        const errorCampo = errores[campo.nombre];

        return (
          <div className={styles.campo} key={campo.nombre}>
            <label htmlFor={id}>
              {campo.etiqueta}
              {campo.requerido && <span aria-hidden="true"> *</span>}
            </label>
            {campo.ayuda && <small>{campo.ayuda}</small>}

            {campo.tipo === "imagen" && (
              <CampoImagen
                id={id}
                valor={valores[campo.nombre]}
                onChange={(valor) => cambiar(campo.nombre, valor)}
                error={errorCampo}
              />
            )}

            {campo.tipo === "lista" && (
              <CampoLista
                id={id}
                campo={campo}
                valor={valores[campo.nombre]}
                onChange={(valor) => cambiar(campo.nombre, valor)}
                error={errorCampo}
              />
            )}

            {campo.tipo === "textarea" && (
              <textarea
                id={id}
                rows={5}
                value={valores[campo.nombre]}
                onChange={(evento) => cambiar(campo.nombre, evento.target.value)}
                aria-invalid={Boolean(errorCampo)}
                maxLength={campo.max}
              />
            )}

            {campo.tipo === "texto" && (
              <input
                id={id}
                type="text"
                value={valores[campo.nombre]}
                onChange={(evento) => cambiar(campo.nombre, evento.target.value)}
                placeholder={campo.placeholder}
                aria-invalid={Boolean(errorCampo)}
                maxLength={campo.max}
                autoComplete="off"
              />
            )}

            {errorCampo && (
              <p className={styles.errorCampo} role="alert">
                {errorCampo}
              </p>
            )}
          </div>
        );
      })}

      {error && (
        <p className={styles.errorGeneral} role="alert">
          {error}
        </p>
      )}

      <div className={styles.formularioAcciones}>
        <button type="submit" className={styles.botonPrimario} disabled={enviando}>
          {enviando ? "Guardando…" : item ? "Guardar cambios" : `Crear ${recurso.singular}`}
        </button>
        <Link href={`/admin/secciones/${recurso.clave}`} className={styles.botonSecundario}>
          Cancelar
        </Link>
      </div>
    </form>
  );
}
