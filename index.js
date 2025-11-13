const express = require("express");
const router = express.Router();
const CazadorMongo = require("../models/cazadorMongo"); 

/**
 * @swagger
 * tags:
 *   name: Mongo
 *   description: CRUD de cazadores en MongoDB
 */

/**
 * @swagger
 * /mongo/cazadores:
 *   get:
 *     summary: Obtiene todos los cazadores (MongoDB)
 *     tags: [Mongo]
 */
router.get("/cazadores", async (req, res) => {
  try {
    const cazadores = await CazadorMongo.find();
    res.json(cazadores);
  } catch (error) {
    console.error(" Error al obtener cazadores:", error);
    res.status(500).json({ mensaje: "Error al obtener cazadores" });
  }
});

/**
 * @swagger
 * /mongo/cazadores/{nombre}:
 *   get:
 *     summary: Obtiene un cazador por nombre (MongoDB)
 *     tags: [Mongo]
 */
router.get("/cazadores/:nombre", async (req, res) => {
  try {
    const nombre = decodeURIComponent(req.params.nombre); // ✅ Soluciona el error 500 con nombres con espacios
    const cazador = await CazadorMongo.findOne({ nombre });

    if (!cazador) {
      return res.status(404).json({ mensaje: "Cazador no encontrado" });
    }

    res.json(cazador);
  } catch (error) {
    console.error(" Error al obtener cazador:", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
});

/**
 * @swagger
 * /mongo/cazadores:
 *   post:
 *     summary: Crea un nuevo cazador (MongoDB)
 *     tags: [Mongo]
 */
router.post("/cazadores", async (req, res) => {
  try {
    const { nombre, edad, altura, peso, url_imagen } = req.body;

    if (!nombre) {
      return res.status(400).json({ mensaje: "El nombre es obligatorio" });
    }

    const nuevoCazador = new CazadorMongo({
      nombre,
      edad,
      altura,
      peso,
      url_imagen,
    });

    await nuevoCazador.save();
    res.status(201).json(nuevoCazador);
  } catch (error) {
    console.error(" Error al crear cazador:", error);
    res.status(500).json({ mensaje: "Error al crear cazador" });
  }
});

/**
 * @swagger
 * /mongo/cazadores/{nombre}:
 *   put:
 *     summary: Actualiza un cazador existente (MongoDB)
 *     tags: [Mongo]
 */
router.put("/cazadores/:nombre", async (req, res) => {
  try {
    const nombre = decodeURIComponent(req.params.nombre);
    const { edad, altura, peso, url_imagen } = req.body;

    const cazadorActualizado = await CazadorMongo.findOneAndUpdate(
      { nombre },
      { edad, altura, peso, url_imagen },
      { new: true }
    );

    if (!cazadorActualizado) {
      return res.status(404).json({ mensaje: "Cazador no encontrado" });
    }

    res.json(cazadorActualizado);
  } catch (error) {
    console.error(" Error al actualizar cazador:", error);
    res.status(500).json({ mensaje: "Error al actualizar cazador" });
  }
});

/**
 * @swagger
 * /mongo/cazadores/{nombre}:
 *   delete:
 *     summary: Elimina un cazador por nombre (MongoDB)
 *     tags: [Mongo]
 */
router.delete("/cazadores/:nombre", async (req, res) => {
  try {
    const nombre = decodeURIComponent(req.params.nombre);
    const eliminado = await CazadorMongo.findOneAndDelete({ nombre });

    if (!eliminado) {
      return res.status(404).json({ mensaje: "Cazador no encontrado" });
    }

    res.json({ mensaje: "Cazador eliminado correctamente" });
  } catch (error) {
    console.error(" Error al eliminar cazador:", error);
    res.status(500).json({ mensaje: "Error al eliminar cazador" });
  }
});

module.exports = router;
