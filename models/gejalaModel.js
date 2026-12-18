import { Sequelize } from "sequelize";
import db from "../config/database.js";

const { DataTypes } = Sequelize;

const GejalaModel = db.define('gejala', {
    kuesioner_gejala: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    indikator: {
        type: DataTypes.STRING,
        allowNull: false
    },
    deskripsi: {
        type: DataTypes.TEXT,
        allowNull: false
    },
}, {
    freezeTableName: true
});

export default GejalaModel;
