"use client";

import styles from "./contenido.module.css";

// Lista de textos que se pueden agregar, quitar y reordenar
// (ingredientes, pasos de preparación, párrafos...).
export default function CampoLista({ id, campo, valor, onChange, error }) {
  const items = valor.length > 0 ? valor : [""];
  const etiqueta = campo.itemEtiqueta ?? "Elemento";
  const llena = items.length >= (campo.maxItems ?? 50);

  const cambiar = (indice, texto) =>
    onChange(items.map((actual, i) => (i === indice ? texto : actual)));

  const quitar = (indice) => onChange(items.filter((_, i) => i !== indice));

  const mover = (indice, salto) => {
    const destino = indice + salto;
    if (destino < 0 || destino >= items.length) return;
    const copia = [...items];
    [copia[indice], copia[destino]] = [copia[destino], copia[indice]];
    onChange(copia);
  };

  return (
    <div className={styles.lista}>
      {items.map((texto, indice) => (
        <div className={styles.listaFila} key={indice}>
          <span className={styles.listaNumero} aria-hidden="true">
            {indice + 1}
          </span>

          {campo.multilinea ? (
            <textarea
              id={indice === 0 ? id : undefined}
              value={texto}
              rows={3}
              onChange={(evento) => cambiar(indice, evento.target.value)}
              aria-label={`${etiqueta} ${indice + 1}`}
              aria-invalid={Boolean(error)}
            />
          ) : (
            <input
              id={indice === 0 ? id : undefined}
              type="text"
              value={texto}
              onChange={(evento) => cambiar(indice, evento.target.value)}
              aria-label={`${etiqueta} ${indice + 1}`}
              aria-invalid={Boolean(error)}
              autoComplete="off"
              placeholder={campo.placeholder}
            />
          )}

          <div className={styles.listaBotones}>
            <button
              type="button"
              onClick={() => mover(indice, -1)}
              disabled={indice === 0}
              aria-label={`Subir ${etiqueta.toLowerCase()} ${indice + 1}`}
            >
              ↑
            </button>
            <button
              type="button"
              onClick={() => mover(indice, 1)}
              disabled={indice === items.length - 1}
              aria-label={`Bajar ${etiqueta.toLowerCase()} ${indice + 1}`}
            >
              ↓
            </button>
            <button
              type="button"
              onClick={() => quitar(indice)}
              disabled={items.length === 1 && !texto}
              aria-label={`Quitar ${etiqueta.toLowerCase()} ${indice + 1}`}
            >
              ✕
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        className={styles.botonSecundario}
        onClick={() => onChange([...items, ""])}
        disabled={llena}
      >
        + Agregar {etiqueta.toLowerCase()}
      </button>
    </div>
  );
}
