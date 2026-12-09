// Secciones de la web que el administrador edita con orden (experiencias, consejos,
// fiestas, historia...). Recetas, centros turísticos, fiestas y relatos de historia
// tienen su propio módulo (contenido.controller.js).
// Cada recurso = una tabla de Prisma (modelo) + los campos de su formulario.
// El panel del frontend arma sus formularios leyendo esta misma definición
// (GET /api/admin/secciones), así que agregar un campo aquí lo agrega en el panel.
//
// tipos de campo: texto | textarea | imagen | lista
//   - lista: varios textos (ingredientes, pasos...). max = largo de cada texto.

export const recursos = {
  experiencias: {
    modelo: "experiencia",
    etiqueta: "Experiencias",
    singular: "experiencia",
    seccion: "Turismo",
    descripcion: "Las experiencias principales que ofrece Celendín.",
    publico: "/turismo",
    campoTitulo: "titulo",
    campoSubtitulo: "texto",
    campoImagen: "icono",
    campos: [
      { nombre: "icono", etiqueta: "Ícono", tipo: "imagen", requerido: true },
      {
        nombre: "titulo",
        etiqueta: "Título",
        tipo: "texto",
        requerido: true,
        max: 60,
      },
      {
        nombre: "texto",
        etiqueta: "Descripción corta",
        tipo: "textarea",
        requerido: true,
        max: 300,
      },
    ],
  },

  consejos: {
    modelo: "consejo",
    etiqueta: "Consejos para el visitante",
    singular: "consejo",
    seccion: "Turismo",
    descripcion: "Recomendaciones para quien visita la provincia.",
    publico: "/turismo",
    campoTitulo: "texto",
    campos: [
      {
        nombre: "texto",
        etiqueta: "Consejo",
        tipo: "textarea",
        requerido: true,
        max: 300,
      },
    ],
  },

  momentos: {
    modelo: "momento",
    etiqueta: "Momentos de la celebración",
    singular: "momento",
    seccion: "Fiestas",
    descripcion: "Los pasos de “Así se vive la celebración”.",
    publico: "/fiestas",
    campoTitulo: "titulo",
    campoSubtitulo: "descripcion",
    campos: [
      {
        nombre: "titulo",
        etiqueta: "Título",
        tipo: "texto",
        requerido: true,
        max: 120,
      },
      {
        nombre: "descripcion",
        etiqueta: "Descripción",
        tipo: "textarea",
        requerido: true,
        max: 500,
      },
    ],
  },

  "historia-secciones": {
    modelo: "seccionHistoria",
    etiqueta: "Secciones de historia",
    singular: "sección de historia",
    seccion: "Historia",
    descripcion:
      "Los textos largos con foto (Orígenes, Fundación...). Se alternan izquierda y derecha.",
    publico: "/historia",
    campoTitulo: "titulo",
    campoImagen: "imagen",
    campos: [
      {
        nombre: "titulo",
        etiqueta: "Título",
        tipo: "texto",
        requerido: true,
        max: 150,
      },
      {
        nombre: "parrafos",
        etiqueta: "Párrafos",
        tipo: "lista",
        multilinea: true,
        requerido: true,
        max: 2500,
        maxItems: 12,
        itemEtiqueta: "Párrafo",
      },
      { nombre: "imagen", etiqueta: "Foto", tipo: "imagen", requerido: true },
      {
        nombre: "imagenAlt",
        etiqueta: "Descripción de la foto (accesibilidad)",
        tipo: "texto",
        max: 150,
      },
    ],
  },

  "linea-tiempo": {
    modelo: "lineaTiempo",
    etiqueta: "Línea del tiempo",
    singular: "hito",
    seccion: "Historia",
    descripcion: "Los hitos de la línea del tiempo de Celendín.",
    publico: "/historia",
    campoTitulo: "titulo",
    campoSubtitulo: "periodo",
    campos: [
      {
        nombre: "periodo",
        etiqueta: "Período",
        tipo: "texto",
        requerido: true,
        max: 60,
        placeholder: "Siglo XIX",
      },
      {
        nombre: "titulo",
        etiqueta: "Título",
        tipo: "texto",
        requerido: true,
        max: 120,
      },
      {
        nombre: "texto",
        etiqueta: "Descripción",
        tipo: "textarea",
        requerido: true,
        max: 1000,
      },
    ],
  },

  cultura: {
    modelo: "cultura",
    etiqueta: "Cultura y tradiciones",
    singular: "tradición",
    seccion: "Historia",
    descripcion: "Las tarjetas de “Cultura y Tradiciones”.",
    publico: "/historia",
    campoTitulo: "titulo",
    campoSubtitulo: "periodo",
    campoImagen: "imagen",
    campos: [
      {
        nombre: "periodo",
        etiqueta: "Período",
        tipo: "texto",
        requerido: true,
        max: 60,
      },
      {
        nombre: "titulo",
        etiqueta: "Título",
        tipo: "texto",
        requerido: true,
        max: 120,
      },
      { nombre: "imagen", etiqueta: "Foto", tipo: "imagen", requerido: true },
      {
        nombre: "imagenAlt",
        etiqueta: "Descripción de la foto (accesibilidad)",
        tipo: "texto",
        max: 150,
      },
      {
        nombre: "texto",
        etiqueta: "Descripción",
        tipo: "textarea",
        requerido: true,
        max: 1000,
      },
    ],
  },
};
