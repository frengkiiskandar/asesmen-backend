import { Sequelize } from "sequelize";
import db from "../config/database.js";
import HasilAsesmen from "./hasilAsesmenModel.js";
import SpektrumModel from "./spektrumModel.js";

const { DataTypes } = Sequelize;

const DetailHasilAsesmen = db.define(
  "detail_hasil_asesmen",
  {
    hasil_asesmen_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "hasil_asesmen",
        key: "id",
      },
    },
    spektrum_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "spektrum",
        key: "id",
      },
    },
    nilai_cf: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    persentase: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    freezeTableName: true,
    indexes: [
      {
        unique: true,
        fields: ["hasil_asesmen_id", "spektrum_id"],
      },
    ],
  }
);

// Relasi Hasil Asesmen
HasilAsesmen.hasMany(DetailHasilAsesmen, {
  foreignKey: "hasil_asesmen_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

DetailHasilAsesmen.belongsTo(HasilAsesmen, {
  foreignKey: "hasil_asesmen_id",
});

// Relasi Spektrum
SpektrumModel.hasMany(DetailHasilAsesmen, {
  foreignKey: "spektrum_id",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

DetailHasilAsesmen.belongsTo(SpektrumModel, {
  foreignKey: "spektrum_id",
});

export default DetailHasilAsesmen;