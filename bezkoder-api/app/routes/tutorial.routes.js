module.exports = app => {
  const tutorials = require("../controllers/tutorial.controller.js");

  var router = require("express").Router();

  // Crear un nuevo Tutorial
  router.post("/", tutorials.create);

  // Obtener todos los Tutoriales (con/sin filtro por título)
  router.get("/", tutorials.findAll);

  // Obtener todos los Tutoriales "publicados"
  router.get("/published", tutorials.findAllPublished);

  // Obtener un solo Tutorial por id
  router.get("/:id", tutorials.findOne);

  // Actualizar un Tutorial por id
  router.put("/:id", tutorials.update);

  // Eliminar un Tutorial por id
  router.delete("/:id", tutorials.delete);

  // Eliminar TODOS los Tutoriales
  router.delete("/", tutorials.deleteAll);

  // URL base para todas estas rutas
  app.use('/api/tutorials', router);
};