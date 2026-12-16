export async function apiAdmin(ruta, { metodo = "GET", cuerpo } = {}) {
  const respuesta = await fetch(ruta, {
    method: metodo,
    headers: cuerpo ? { "Content-Type": "application/json" } : undefined,
    body: cuerpo ? JSON.stringify(cuerpo) : undefined,
    cache: "no-store",
  });

  const datos = await respuesta.json().catch(() => ({}));
  return { status: respuesta.status, ok: respuesta.ok, datos };
}

export async function subirImagen(archivo) {
  const firmaRespuesta = await fetch("/api/admin/cloudinary/signature", {
    method: "POST",
  });
  const firma = await firmaRespuesta.json();
  if (!firmaRespuesta.ok) {
    throw new Error(firma.error || "No se pudo preparar la subida.");
  }

  const formulario = new FormData();
  formulario.append("file", archivo);
  formulario.append("api_key", firma.apiKey);
  formulario.append("timestamp", firma.timestamp);
  formulario.append("signature", firma.signature);
  formulario.append("folder", firma.folder);

  const respuesta = await fetch(
    `https://api.cloudinary.com/v1_1/${firma.cloudName}/image/upload`,
    { method: "POST", body: formulario },
  );
  const datos = await respuesta.json();
  if (!respuesta.ok) {
    throw new Error(datos.error?.message || "No se pudo subir la imagen.");
  }
  return datos.secure_url;
}
