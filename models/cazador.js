const { DataTypes, Sequelize } = require("sequelize");
const mongoose = require("mongoose");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.MYSQL_DB || "hunterxhunter",
  process.env.MYSQL_USER || "root",
  process.env.MYSQL_PASS || "",
  {
    host: process.env.MYSQL_HOST || "localhost",
    dialect: "mysql",
    logging: false,
  }
);

const CazadorMySQL = sequelize.define(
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

const sincronizarMySQL = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión MySQL OK");
    await CazadorMySQL.sync();
    console.log("Tabla 'personajes' sincronizada en MySQL");
  } catch (error) {
    console.error("Error sincronizando MySQL:", error);
  }
};

mongoose.set('strictQuery', false);

const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/hunterxhunter";

mongoose.connect(mongoUri, {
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
  CazadorMySQL,
  sincronizarMySQL,
  sequelize,
  CazadorMongo
};
