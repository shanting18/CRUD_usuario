// archivo principal doonde se inicia el servidor
require("dotenv").config();

const app = require("./src/app");
const conexionDb = require("./src/config/database");

conexionDb();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor ejecutandose en el puerto: " + PORT);
});
