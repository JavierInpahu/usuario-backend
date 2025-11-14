const express = require("express");
const router = express.Router();
const { CazadorMongo } = require("../models/cazador");
const { ColaOperacion } = require("../models/colaOperacion"); 


/**
 * @swagger
 * tags:
 *   - name: MongoDB
 *     description: Operaciones con cazadores en MongoDB
 */

/**
 * @swagger
 * /mongo/cazadores:
 *   get:
 *     tags: [MongoDB]
 *     summary: Obtiene todos los personajes de MongoDB
 *     responses:
 *       200:
 *         description: Lista de personajes
 */
router.get("/cazadores", async (req, res) => {
  try {
    const personajes = await CazadorMongo.find();
    res.json(personajes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener los personajes" });
  }
});

/**
 * @swagger
 * /mongo/cazadores/{id}:
 *   get:
 *     tags: [MongoDB]
 *     summary: Busca un personaje por ID en MongoDB
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID del personaje a buscar
 *     responses:
 *       200:
 *         description: Datos del personaje
 *       404:
 *         description: Personaje no encontrado
 */
router.get("/cazadores/:id", async (req, res) => {
  try {
    const personaje = await CazadorMongo.findById(req.params.id);
    if (!personaje) return res.status(404).json({ error: "Personaje no encontrado" });
    res.json(personaje);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al buscar el personaje" });
  }
});

/**
 * @swagger
 * /mongo/cazadores:
 *   post:
 *     tags: [MongoDB]
 *     summary: Crea un nuevo personaje en MongoDB
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - edad
 *               - altura
 *               - peso
 *               - url_imagen
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Gon Freecss
 *               edad:
 *                 type: integer
 *                 example: 12
 *               altura:
 *                 type: number
 *                 example: 1.57
 *               peso:
 *                 type: number
 *                 example: 50.0
 *               url_imagen:
 *                 type: string
 *                 example: "https://imagen.com/gon.png"
 *     responses:
 *       201:
 *         description: Personaje creado correctamente
 *       500:
 *         description: Error al crear el personaje
 */
router.post("/cazadores", async (req, res) => {
  try {
    const nuevo = new CazadorMongo(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (err) {
    console.error("Error al crear, guardando en cola:", err);
    try {
      await ColaOperacion.create({
        operacion: "crear",
        datos: req.body,
      });
      res.status(202).json({
        mensaje: "Servicio temporalmente no disponible, la operación será procesada luego",
      });
    } catch (e) {
      console.error("Error guardando en cola:", e);
      res.status(500).json({ error: "Error interno, intenta más tarde" });
    }
  }
});

/**
 * @swagger
 * /mongo/cazadores/nombre/{nombre}:
 *   put:
 *     tags: [MongoDB]
 *     summary: Actualiza un personaje por nombre en MongoDB
 *     parameters:
 *       - in: path
 *         name: nombre
 *         schema:
 *           type: string
 *         required: true
 *         description: Nombre del personaje a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Gon Freecss"
 *               edad:
 *                 type: integer
 *               altura:
 *                 type: number
 *               peso:
 *                 type: number
 *               url_imagen:
 *                 type: string
 *     responses:
 *       200:
 *         description: Personaje actualizado correctamente
 *       404:
 *         description: Personaje no encontrado
 *       500:
 *         description: Error al actualizar el personaje
 */
router.put("/cazadores/nombre/:nombre", async (req, res) => {
  try {
    const { nombre } = req.params;
    const personaje = await CazadorMongo.findOne({ nombre });
    if (!personaje) return res.status(404).json({ error: "Personaje no encontrado" });

    Object.assign(personaje, req.body);
    await personaje.save();
    res.json(personaje);
  } catch (err) {
    console.error("Error al actualizar, guardando en cola:", err);
    try {
      await ColaOperacion.create({
        operacion: "actualizar",
        datos: { nombre: req.params.nombre, ...req.body },
      });
      res.status(202).json({
        mensaje: "Servicio temporalmente no disponible, la operación será procesada luego",
      });
    } catch (e) {
      console.error("Error guardando en cola:", e);
      res.status(500).json({ error: "Error interno, intenta más tarde" });
    }
  }
});

/**
 * @swagger
 * /mongo/cazadores/nombre/{nombre}:
 *   delete:
 *     tags: [MongoDB]
 *     summary: Elimina un personaje por nombre en MongoDB
 *     parameters:
 *       - in: path
 *         name: nombre
 *         schema:
 *           type: string
 *         required: true
 *         description: Nombre del personaje a eliminar
 *     responses:
 *       200:
 *         description: Personaje eliminado correctamente
 *       404:
 *         description: Personaje no encontrado
 *       500:
 *         description: Error al eliminar el personaje
 */
router.delete("/cazadores/nombre/:nombre", async (req, res) => {
  try {
    const { nombre } = req.params;
    const personaje = await CazadorMongo.findOne({ nombre });
    if (!personaje) return res.status(404).json({ error: "Personaje no encontrado" });

    await personaje.deleteOne();
    res.json({ mensaje: "Personaje eliminado correctamente" });
  } catch (err) {
    console.error("Error al eliminar, guardando en cola:", err);
    try {
      await ColaOperacion.create({
        operacion: "eliminar",
        datos: { nombre: req.params.nombre },
      });
      res.status(202).json({
        mensaje: "Servicio temporalmente no disponible, la operación será procesada luego",
      });
    } catch (e) {
      console.error("Error guardando en cola:", e);
      res.status(500).json({ error: "Error interno, intenta más tarde" });
    }
  }
});

module.exports = router;
