const mongoose = require("mongoose");

const conexionDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("conexion a la base de datos establecida");
  } catch (error) {
    console.error("error al conertal la base de datos");
  }
};

module.exports = conexionDb;
