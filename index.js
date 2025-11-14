const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");
require("dotenv").config();

const postgresRoutes = require("./routes/postgres");
const mongoRoutes = require("./routes/mongo");
const { sincronizarPostgres } = require("./models/cazador");

const app = express();

app.use(cors());
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Hunter x Hunter API",
      version: "1.0.0",
      description: "API para manejar personajes en PostgreSQL y MongoDB",
    },
    servers: [
      {
        url: process.env.NODE_ENV === "production"
          ? "https://hunterxhunter-backend.onrender.com"
          : "http://localhost:3000",
        description: "Servidor API",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.use("/postgres", postgresRoutes);
app.use("/mongo", mongoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  try {
    await sincronizarPostgres();
    console.log(`Servidor corriendo en puerto ${PORT}`);
    console.log("Swagger: /api-docs");
    console.log("PostgreSQL: /postgres/cazadores");
    console.log("MongoDB: /mongo/cazadores");
  } catch (error) {
    console.error("Error al sincronizar PostgreSQL:", error);
  }
});
