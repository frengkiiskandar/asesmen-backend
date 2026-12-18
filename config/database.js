import { Sequelize } from "sequelize";
const db = new Sequelize('konseling', 'iskandar', 'iskandar',{
    host : process.env.host || 'localhost',
    dialect: "mysql"
})

export default db