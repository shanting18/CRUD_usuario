const sesionServicio = require("../services/sesionServicio");

class sesisonController {
  static async registrar(req, res) {
    try {
      const user = await sesionServicio.registrar(req.body);

      res.status(201).json({
        mensaje: "usuario creado",
        user,
      });
    } catch (error) {
      res.status(400).json({
        mensaje: error.message,
      });
    }
  }

  static async todosLosUsuarios(req, res) {
    try {
      const users = await sesionServicio.todosLosUsuarios();

      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ mensaje: error.message });
    }
  }

  static async UsuarioPoId(req, res) {
    try {
      const user = await sesionServicio.UsuarioPoId(req.params.id);

      res.status(200).json(user);
    } catch (error) {
      res.status(404).json({ mensaje: error.message });
    }
  }

  static async actualizar(req, res) {
    try {
      const user = await sesionServicio.actualizar(req.params.id, req.body);

      res.status(200).json({
        mensaje: "Usuario actualizado",
        user,
      });
    } catch (error) {
      res.status(404).json({ mensaje: error.message });
    }
  }

  static async eliminar(req, res) {
    try {
      await sesionServicio.eliminar(req.params.id);

      res.status(200).json({
        mensaje: "Usuario eliminado",
      });
    } catch (error) {
      res.status(404).json({ mensaje: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { usuario, password } = req.body;
      await sesionServicio.login(usuario, password);

      res.status(200).json({
        mensaje: "autanticacion exitosa",
      });
    } catch (error) {
      res.status(401).json({
        mensaje: error.message,
      });
    }
  }
}

module.exports = sesisonController;
