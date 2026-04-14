import { Sequelize } from "sequelize";
import db from "../config/database.js";

const { DataTypes } = Sequelize;

const Penyakit = db.define('penyakit', {
    namaPenyakit: {
        type: DataTypes.STRING,
        allowNull: false
    },
    deskripsi: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    pencegahan : {
        type : DataTypes.STRING,
        allowNull :true
    },
}, {
    freezeTableName: true
});

export default Penyakit;
