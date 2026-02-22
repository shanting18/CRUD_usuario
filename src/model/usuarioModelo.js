const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },

    apellido: {
      type: String,
      required: true,
      trim: true,
    },

    usuario: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    correo: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    telefono: {
      type: String,
      required: true,
    },

    direccion: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },
  },
  {
    // Agrega automáticamente createdAt y updatedAt
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);
