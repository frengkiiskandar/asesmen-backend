import { Sequelize } from "sequelize";
import db from "../config/database.js";

const { DataTypes } = Sequelize;

const SpektrumModel = db.define('spektrum', {
    namaSpektrum: {
        type: DataTypes.STRING,
        allowNull: false
    },
    deskripsi: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    saran : {
        type : DataTypes.TEXT,
        allowNull :true
    },
}, {
    freezeTableName: true
});

export default SpektrumModel;
