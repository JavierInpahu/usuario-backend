const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Conectado a MongoDB correctamente"))
  .catch(err => console.error("Error conectando a MongoDB:", err));
