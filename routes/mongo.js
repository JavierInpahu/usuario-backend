const express = require("express");
const router = express.Router();
const { CazadorMongo } = require("../models/cazador");

router.get("/cazadores", async (req, res) => {
  try {
    const personajes = await CazadorMongo.find();
    res.json(personajes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener los personajes" });
  }
});

router.post("/cazadores", async (req, res) => {
  try {
    const nuevo = new CazadorMongo(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (err) {
    console.error("Error al crear personaje:", err);
    res.status(400).json({ error: "Datos inválidos o incompletos" });
  }
});

module.exports = router;
