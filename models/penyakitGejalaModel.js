import { Sequelize } from "sequelize";
import db from "../config/database.js";
import Penyakit from "./penyakitModel.js";
import Gejala from "./gejalaModel.js";

const { DataTypes } = Sequelize;

const PenyakitGejala = db.define(
  "penyakit_gejala",
  {
    penyakit_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "penyakit",
        key: "id",
      },
    },
    gejala_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "gejala",
        key: "id",
      },
    },
    cf_pakar: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
  },
);

/* =====================
      RELASI MODEL
===================== */

// Penyakit → punya banyak relasi ke tabel pivot
Penyakit.hasMany(PenyakitGejala, {
  foreignKey: "penyakit_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
PenyakitGejala.belongsTo(Penyakit, { foreignKey: "penyakit_id" });

// Gejala → punya banyak relasi ke tabel pivot
Gejala.hasMany(PenyakitGejala, {
  foreignKey: "gejala_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
PenyakitGejala.belongsTo(Gejala, { foreignKey: "gejala_id" });

export default PenyakitGejala;
