// lógica y acceso a datos.

const User = require("../model/usuarioModelo");

class sesionServicio {
  // registrar usuario
  static async registrar(data) {
    const { nombre, apellido, usuario, correo, telefono, direccion, password } =
      data;

    if (
      !nombre ||
      !apellido ||
      !usuario ||
      !correo ||
      !telefono ||
      !direccion ||
      !password
    ) {
      throw new Error("Todos los campos son obligatorios");
    }

    const usuarioExistente = await User.findOne({
      $or: [{ usuario }, { correo }],
    });

    if (usuarioExistente) {
      throw new Error("El usuario o correo ya existe");
    }

    const nuevoUsuario = await User.create(data);
    return nuevoUsuario;
  }

  // ver todos los usuarios
  static async todosLosUsuarios() {
    return await User.find();
  }

  // ver un usuario
  static async UsuarioPoId(id) {
    const user = await User.findById(id);

    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    return user;
  }

  // actualizar usuario
  static async actualizar(id, data) {
    const user = await User.findByIdAndUpdate(id, data, { new: true });

    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    return user;
  }

  // eliminar usuario
  static async eliminar(id) {
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    return true;
  }

  // loogin

  static async login(usuario, password) {
    if (!usuario || !password) {
      throw new Error("Debe enviar un usuario y una contraseña");
    }

    const user = await User.findOne({ usuario });

    if (!user || user.password !== password) {
      throw new Error("Error de autenticacion");
    }
    return true;
  }
}

module.exports = sesionServicio;
