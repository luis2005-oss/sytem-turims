import {
  Bus,
  CloudSun,
  Compass,
  Landmark,
  Map,
  MapPin,
  Mountain,
  PartyPopper,
  ShoppingBag,
  Soup,
} from "lucide-react";

// Contenido de las secciones del inicio. Edita los textos aquí sin tocar los componentes.

export const detalles = {
  etiqueta: "Conoce Celendín",
  titulo: "Detalles de Celendín",
  parrafos: [
    "Celendín es una ciudad de la región Cajamarca, en el norte andino del Perú. Se levanta entre montañas y valles verdes, en el camino que conecta Cajamarca con Chachapoyas y la ruta hacia Kuélap.",
    "Se la conoce como la Tierra del Sombrero y del Cielo Azul: sus artesanos tejen sombreros de paja que se venden en el mercado dominical, y su iglesia de la Virgen del Carmen, de color azul intenso, domina la Plaza de Armas.",
    "Aquí conviven la tranquilidad de un pueblo andino, una gastronomía de sabores caseros y fiestas que llenan las calles de música, color y devoción.",
  ],
  destacados: [
    { valor: "Cajamarca", texto: "Región" },
    { valor: "Celendín", texto: "Provincia" },
    { valor: "Domingos", texto: "Mercado y sombreros" },
  ],
  imagenes: [
    {
      src: "/images/galeria/plaza_celendin.jpg",
      alt: "Plaza de Armas de Celendín",
    },
    {
      src: "/images/galeria/iglesia_celendina.jpg",
      alt: "Iglesia de la Virgen del Carmen en Celendín",
    },
  ],
};

export const motivos = {
  etiqueta: "Tu próximo destino",
  titulo: "¿Por qué visitar Celendín?",
  descripcion:
    "Seis razones para conocer una de las joyas escondidas del norte del Perú.",
  items: [
    {
      icono: Mountain,
      titulo: "Paisajes andinos",
      texto:
        "Miradores, cascadas y caminos entre montañas con cielos limpios y aire puro.",
      enlace: "/turismo",
      enlaceTexto: "Ver lugares",
    },
    {
      icono: ShoppingBag,
      titulo: "Tierra del sombrero",
      texto:
        "Conoce la tradición artesanal del sombrero de paja y el mercado de los domingos.",
      enlace: "/historia",
      enlaceTexto: "Ver su cultura",
    },
    {
      icono: Soup,
      titulo: "Sabores caseros",
      texto:
        "Caldo verde, humitas, quesillo, manjar blanco y otros platos que huelen a hogar.",
      enlace: "/gastronomia",
      enlaceTexto: "Ver recetas",
    },
    {
      icono: PartyPopper,
      titulo: "Fiestas tradicionales",
      texto:
        "Carnavales, fiestas patronales y celebraciones llenas de música, danza y fe.",
      enlace: "/fiestas",
      enlaceTexto: "Ver fiestas",
    },
    {
      icono: Landmark,
      titulo: "Historia viva",
      texto:
        "Una ciudad con siglos de historia, costumbres que se mantienen y gente cálida.",
      enlace: "/historia",
      enlaceTexto: "Ver historia",
    },
    {
      icono: Compass,
      titulo: "Puerta a nuevas rutas",
      texto:
        "Punto de partida hacia Chachapoyas, el valle del Marañón y los tesoros del nororiente.",
      enlace: "/turismo",
      enlaceTexto: "Planea tu viaje",
    },
  ],
};

export const datosRapidos = {
  titulo: "Datos rápidos de Celendín",
  descripcion: "Lo esencial que debes saber antes de viajar.",
  items: [
    {
      icono: Mountain,
      etiqueta: "Altitud",
      valor: "2,625",
      unidad: "msnm",
      imagen: "/images/portadas/portadaTurismo.jpg",
    },
    {
      icono: Compass,
      etiqueta: "Latitud",
      valor: "6°52′",
      unidad: "Sur",
      imagen: "/images/historia/turismo.jpg",
    },
    {
      icono: Map,
      etiqueta: "Longitud",
      valor: "78°09′",
      unidad: "Oeste",
      imagen: "/images/historia/desarrollo.jpg",
    },
    {
      icono: Bus,
      etiqueta: "Desde Cajamarca",
      valor: "≈ 2 h",
      unidad: "por carretera · 51 km en línea recta",
      imagen: "/images/portadas/portadahistoria.jpg",
    },
    {
      icono: MapPin,
      etiqueta: "Región",
      valor: "Cajamarca",
      unidad: "Perú",
      imagen: "/images/historia/celendin-historia.jpg",
    },
    {
      icono: CloudSun,
      etiqueta: "Clima",
      valor: "Templado",
      unidad: "agradable casi todo el año",
      imagen: "/fondocelendin.jpg",
    },
  ],
};
