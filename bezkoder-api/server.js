const express = require("express");
const cors = require("cors");
const app = express();

// --- 1. Configuración de Middleware ---

// Opciones de CORS (permite solo peticiones de localhost:8081)
var corsOptions = {
  origin: "*" 
};

app.use(cors(corsOptions));

// Middleware para "entender" JSON que viene en las peticiones
app.use(express.json());

// Middleware para "entender" datos de formularios (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));


// --- 2. Conexión y Sincronización de la Base de Datos ---

const db = require("./app/models");

// db.sequelize.sync() sincroniza los modelos con la base de datos.
// Esto CREARÁ la tabla "tutorials" si no existe.
db.sequelize.sync()
  .then(() => {
    console.log("Base de datos sincronizada.");
  })
  .catch((err) => {
    console.log("Error al sincronizar la base de datos: " + err.message);
  });

/* // --- Opcional: Para desarrollo (borra y resetea la DB) ---
// Si necesitas borrar todo y empezar de cero, descomenta esta línea:
db.sequelize.sync({ force: true }).then(() => {
  console.log("DB borrada y re-sincronizada.");
});
*/


// --- 3. Definición de Rutas ---


// Ruta simple de bienvenida
app.get("/", (req, res) => {
  res.json({ message: "Bienvenido a la aplicación de Bezkoder." });
});

// ¡ESTA ES LA LÍNEA CLAVE!
// Importa y usa las rutas que definiste en tutorial.routes.js
require("./app/routes/tutorial.routes.js")(app);


// --- 4. Iniciar el Servidor ---

// Define el puerto (8080 por defecto)
const PORT = process.env.PORT || 3000;

// Inicia el servidor
app.listen(PORT, () => {
  console.log(`El servidor está corriendo en el puerto ${PORT}.`);
});