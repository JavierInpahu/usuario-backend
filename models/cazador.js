const mongoose = require("mongoose");
require("dotenv").config();

mongoose.set("strictQuery", false);

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/hunterxhunter";

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("Conexión MongoDB OK");
  })
  .catch((err) => {
    console.error("Error conectando a MongoDB:", err);
  });

const CazadorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  timestamp: { 
    type: String, 
    default: () => new Date().toISOString()  
  },
});

const CazadorMongo =
  mongoose.models.Cazador || mongoose.model("Cazador", CazadorSchema, "cazadores");

module.exports = {
  CazadorMongo,
};
