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
        url: "https://hunterxhunter-backend.onrender.com",
        description: "Servidor en Render (Producción)",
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
const HOST_URL =
  process.env.NODE_ENV === "production"
    ? "https://hunterxhunter-backend.onrender.com"
    : `http://localhost:${PORT}`;

app.listen(PORT, async () => {
  try {
    await sincronizarPostgres();
    console.log(`Servidor corriendo en puerto ${PORT}`);
    console.log(`Documentación Swagger disponible en: ${HOST_URL}/api-docs`);
    console.log(`Rutas PostgreSQL disponibles en: ${HOST_URL}/postgres/cazadores`);
    console.log(`Rutas MongoDB disponibles en: ${HOST_URL}/mongo/cazadores`);
  } catch (error) {
    console.error("Error al sincronizar PostgreSQL:", error);
  }
});
