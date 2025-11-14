const mongoose = require("mongoose");
const { CazadorMongo } = require("./models/cazador");
const ColaOperacion = require("./models/colaOperacion");

async function procesarCola() {
  console.log("Worker: Procesando cola de operaciones pendientes...");

  try {
    const operacionesPendientes = await ColaOperacion.find({ estado: "pendiente" });

    for (const op of operacionesPendientes) {
      try {
        if (op.tipo === "insertar") {
          const nuevo = new CazadorMongo(op.datos);
          await nuevo.save();

          op.estado = "completado";
          await op.save();

          console.log(`Worker: Operación de inserción completada para ${op.datos.nombre}`);
        }
      } catch (error) {
        console.error(`Worker: Error al procesar operación ${op._id}`, error);
      }
    }
  } catch (error) {
    console.error("Worker: Error al consultar la cola", error);
  }
}

setInterval(procesarCola, 30000);

module.exports = { procesarCola };
