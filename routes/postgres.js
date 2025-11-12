const express = require("express");
const router = express.Router();
const { CazadorPostgres } = require("../models/cazador");

/**
 * @swagger
 * tags:
 *   - name: PostgreSQL
 *     description: Operaciones con cazadores en PostgreSQL
 */

/**
 * @swagger
 * /postgres/cazadores:
 *   get:
 *     tags: [PostgreSQL]
 *     summary: Obtiene todos los personajes de PostgreSQL
 *     responses:
 *       200:
 *         description: Lista de personajes
 */
router.get("/cazadores", async (req, res) => {
  try {
    const personajes = await CazadorPostgres.findAll();
    res.json(personajes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener los personajes" });
  }
});

/**
 * @swagger
 * /postgres/cazadores/{id}:
 *   get:
 *     tags: [PostgreSQL]
 *     summary: Busca un personaje por ID en PostgreSQL
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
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
    const personaje = await CazadorPostgres.findByPk(req.params.id);
    if (!personaje) return res.status(404).json({ error: "Personaje no encontrado" });
    res.json(personaje);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al buscar el personaje" });
  }
});

/**
 * @swagger
 * /postgres/cazadores:
 *   post:
 *     tags: [PostgreSQL]
 *     summary: Crea un nuevo personaje en PostgreSQL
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
 *       400:
 *         description: Datos inválidos o incompletos
 *       500:
 *         description: Error al crear el personaje
 */
router.post("/cazadores", async (req, res) => {
  try {
    const { nombre, edad, altura, peso, url_imagen } = req.body;

    // Validación básica para evitar errores de validación Sequelize
    if (
      !nombre ||
      typeof nombre !== "string" ||
      !Number.isInteger(edad) ||
      typeof altura !== "number" ||
      typeof peso !== "number" ||
      !url_imagen ||
      typeof url_imagen !== "string"
    ) {
      return res.status(400).json({ error: "Datos inválidos o incompletos" });
    }

    const nuevo = await CazadorPostgres.create({
      nombre,
      edad,
      altura,
      peso,
      url_imagen,
    });

    res.status(201).json(nuevo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear el personaje", detalle: err.message });
  }
});

/**
 * @swagger
 * /postgres/cazadores/nombre/{nombre}:
 *   put:
 *     tags: [PostgreSQL]
 *     summary: Actualiza un personaje por nombre en PostgreSQL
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
    const personaje = await CazadorPostgres.findOne({ where: { nombre } });
    if (!personaje) return res.status(404).json({ error: "Personaje no encontrado" });

    await personaje.update(req.body);
    res.json(personaje);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar el personaje" });
  }
});

/**
 * @swagger
 * /postgres/cazadores/nombre/{nombre}:
 *   delete:
 *     tags: [PostgreSQL]
 *     summary: Elimina un personaje por nombre en PostgreSQL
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
    const personaje = await CazadorPostgres.findOne({ where: { nombre } });
    if (!personaje) return res.status(404).json({ error: "Personaje no encontrado" });

    await personaje.destroy();
    res.json({ mensaje: "Personaje eliminado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar el personaje" });
  }
});

module.exports = router;
