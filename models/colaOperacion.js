const mongoose = require("mongoose");

const colaOperacionSchema = new mongoose.Schema({
  operacion: { type: String, required: true },  
  datos: { type: Object, required: true },      
  estado: { type: String, default: "pendiente" },  
  creadoEn: { type: Date, default: Date.now }
});

const ColaOperacion = mongoose.model("ColaOperacion", colaOperacionSchema);
module.exports = ColaOperacion;
