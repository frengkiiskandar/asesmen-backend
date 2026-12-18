import { Sequelize } from "sequelize";
import db from "../config/database.js";
import Mahasiswa from "./mahasiswaModel.js";
import SpektrumModel from "./spektrumModel.js";

const { DataTypes } = Sequelize;

const HasilAsesmen = db.define(
  "hasil_asesmen",
  {
    mahasiswa_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "mahasiswa",
        key: "id",
      },
    },
    spektrum_dominan_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "spektrum",
        key: "id",
      },
    },
    nilai_cf_dominan: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    tanggal_asesmen: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    freezeTableName: true,
  }
);

// Relasi Mahasiswa
Mahasiswa.hasMany(HasilAsesmen, {
  foreignKey: "mahasiswa_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

HasilAsesmen.belongsTo(Mahasiswa, {
  foreignKey: "mahasiswa_id",
});

// Relasi Spektrum Dominan
SpektrumModel.hasMany(HasilAsesmen, {
  foreignKey: "spektrum_dominan_id",
});

HasilAsesmen.belongsTo(SpektrumModel, {
  foreignKey: "spektrum_dominan_id",
});

export default HasilAsesmen;