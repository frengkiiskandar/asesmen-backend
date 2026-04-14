import { Sequelize } from "sequelize";
const db = new Sequelize('sistempakar', 'iskandar', 'iskandar',{
    host : 'localhost',
    dialect: "mysql"
})

export default db