import { Sequelize } from "sequelize";
const db = new Sequelize("konseling", "root", "", {
  host: process.env.host || "localhost",
  dialect: "mysql",
});

export default db;
