const mysql = require("mysql");
const dbConfig = require("../config/db.config.js");

// Crear la conexión
const connection = mysql.createConnection({
  host: dbConfig.HOST,
  port: dbConfig.PORT, // <-- ¡Añade esta línea!
  user: dbConfig.USER,
  password: dbConfig.PASSWORD,
  database: dbConfig.DB
});
// Abrir la conexión
connection.connect(error => {
  if (error) throw error;
  console.log("✅ Conectado a la base de datos MySQL.");
});

module.exports = connection;
