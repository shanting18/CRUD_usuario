// Define los endpoints de autenticación

const express = require("express");
const rutas = express.Router();
const sesisonController = require("../controllers/sesionController");

rutas.post("/registro", sesisonController.registrar);
rutas.post("/login", sesisonController.login);
rutas.get("/usuarios", sesisonController.todosLosUsuarios);
rutas.get("/usuarios/:id", sesisonController.UsuarioPoId);
rutas.put("/usuarios/:id", sesisonController.actualizar);
rutas.delete("/usuarios/:id", sesisonController.eliminar);

module.exports = rutas;
