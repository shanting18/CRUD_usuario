const express = require("express");
const sesionRutas = require("./routes/sesionRutas");

const app = express();

// en esta linea proseso el JSON
app.use(express.json());

// ruta de acceso
app.use("/api/sesion", sesionRutas);

module.exports = app;
