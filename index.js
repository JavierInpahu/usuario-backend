const express = require("express");
const cors = require("cors");
require("dotenv").config();

const mongoRoutes = require("./routes/mongo");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/mongo", mongoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo correctamente en puerto ${PORT}`);
});
