import app from "./app.js";

const puerto = process.env.PORT || 4000;

app.listen(puerto, "0.0.0.0", () => {
  console.log(`Backend escuchando en el puerto ${puerto}`);
});
