import app from "./app.js";

const puerto = process.env.PORT || 4000;

if (process.env.NODE_ENV !== "production") {
  app.listen(puerto, () => {
    console.log(`Backend escuchando en http://localhost:${puerto}`);
  });
}
