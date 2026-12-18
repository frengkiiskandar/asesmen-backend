import { Sequelize } from "sequelize";
import db from "../config/database.js";
import SpektrumModel from "./spektrumModel.js";
import GejalaModel from "./gejalaModel.js";

const { DataTypes } = Sequelize;

const AturanCf = db.define(
  "aturan_cf",
  {
    spektrum_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "spektrum",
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
  }
);

// Relasi Spektrum
SpektrumModel.hasMany(AturanCf, {
  foreignKey: "spektrum_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

AturanCf.belongsTo(SpektrumModel, {
  foreignKey: "spektrum_id",
});

// Relasi Gejala
GejalaModel.hasMany(AturanCf, {
  foreignKey: "gejala_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

AturanCf.belongsTo(GejalaModel, {
  foreignKey: "gejala_id",
});

export default AturanCf;
