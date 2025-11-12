const { DataTypes, Sequelize } = require("sequelize");
const mongoose = require("mongoose");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.POSTGRES_DB || "hunterxhunter",
  process.env.POSTGRES_USER || "hunterxhunter_user",
  process.env.POSTGRES_PASSWORD || "EHAR2o7X5fsKRVFM33xGaMn6uiLs9ick",
  {
    host: process.env.POSTGRES_HOST || "dpg-d497jq63jp1c73cuhggg-a.oregon-postgres.render.com",
    dialect: "postgres",
    port: process.env.POSTGRES_PORT || 5432,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    logging: false,
  }
);

const CazadorPostgres = sequelize.define(
  "Cazador",
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    edad: { type: DataTypes.INTEGER, allowNull: false },
    altura: { type: DataTypes.FLOAT, allowNull: false },
    peso: { type: DataTypes.FLOAT, allowNull: false },
    url_imagen: { type: DataTypes.STRING, allowNull: false },
  },
  {
    tableName: "personajes",
    timestamps: false,
  }
);

const sincronizarPostgres = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión PostgreSQL OK");
    await CazadorPostgres.sync();
    console.log("Tabla 'personajes' sincronizada en PostgreSQL");
  } catch (error) {
    console.error("Error sincronizando PostgreSQL:", error);
  }
};

mongoose.set("strictQuery", false);

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/hunterxhunter";

mongoose
  .connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Conexión MongoDB OK");
  })
  .catch((err) => {
    console.error("Error conectando a MongoDB:", err);
  });

const CazadorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  edad: { type: Number, required: true },
  altura: { type: Number, required: true },
  peso: { type: Number, required: true },
  url_imagen: { type: String, required: true },
});

const CazadorMongo = mongoose.model("personajes", CazadorSchema);

module.exports = {
  CazadorPostgres,
  sincronizarPostgres,
  sequelize,
  CazadorMongo,
};
