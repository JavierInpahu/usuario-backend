const mongoose = require("mongoose");
const { Pool } = require("pg");
require("dotenv").config();

const conectarMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Conexión exitosa a MongoDB");
  } catch (error) {
    console.error("Error conectando a MongoDB:", error);
  }
};

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT,
});

const conectarPostgres = async () => {
  try {
    const client = await pool.connect();
    console.log("Conexión exitosa a PostgreSQL");
    client.release();  
  } catch (error) {
    console.error("Error conectando a PostgreSQL:", error);
  }
};

module.exports = { conectarMongo, conectarPostgres, pool };
