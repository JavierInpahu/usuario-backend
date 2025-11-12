const express = require("express");
const cors = require("cors");
const postgresRoutes = require("./routes/postgres");
const mongoRoutes = require("./routes/mongo");
const { sincronizarPostgres } = require("./models/cazador");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");
require("dotenv").config();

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

app.listen(PORT, async () => {
  await sincronizarPostgres();
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`Documentación Swagger: http://localhost:${PORT}/api-docs`);
  console.log(`Rutas PostgreSQL: http://localhost:${PORT}/postgres/cazadores`);
  console.log(`Rutas Mongo: http://localhost:${PORT}/mongo/cazadores`);
});
