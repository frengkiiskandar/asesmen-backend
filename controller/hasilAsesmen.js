import HasilAsesmen from "../models/hasilAsesmenModel.js";
import Mahasiswa from "../models/mahasiswaModel.js";
import DetailHasilAsesmen from "../models/detailHasilAsesmenModel.js";
import Spektrum from "../models/spektrumModel.js";
import { Op } from "sequelize";

export const getHasilAsesmen = async (req, res) => {
  const {search}  = req.query
  try {
    const response = await HasilAsesmen.findAll({
      include: [
        {
          model: Mahasiswa,
          attributes: ["id", "nama", "nim", "fakultas", "jurusan"],
          where  :
            search ? {
              [Op.or] : [
                {nama : {[Op.like] : `%${search}%`}},
                {nim : {[Op.like] : `%${search}%`}}
              ]
            }
          :undefined
        },
        {
          model: DetailHasilAsesmen,
          include: [
            {
              model: Spektrum,
              attributes: ["namaSpektrum", "deskripsi"],
            },
          ],
        },
      ],
      order: [
        ["createdAt", "DESC"],
        [DetailHasilAsesmen, "nilai_cf", "DESC"],
      ],
    });

    res.status(200).json(response);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Terjadi kesalahan",
    });
  }
};

export const detailHasilAsesmen = async (req, res) => {
  try {
    const response = await DetailHasilAsesmen.findAll({
      where: {
        hasil_asesmen_id: req.params.id,
      },
      order: [["nilai_cf", "DESC"]],
    });
    res.status(200).json({ msg: "data di dapatkan", response });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Terjadi kesalahan",
    });
  }
};
