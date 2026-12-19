// import Penyakit from "../models/penyakitModel.js";
import Gejala from "../models/gejalaModel.js";
// import PenyakitGejala from "../models/penyakitGejalaModel.js";

import { Op } from "sequelize";
import SpektrumModel from "../models/spektrumModel.js";
import AturanCf from "../models/aturanCf.js";

// export const getSpektrum = async (req, res) => {
//   try {
//     const data = await SpektrumModel.findAll();
//     if (!data) return res.status(404).json({ msg: "data masih kosong" });
//     res.status(200).json(data);
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ msg: "terjadi kesalahan" });
//   }
// };

export const getSpektrum = async (req, res) => {
  try {
    const { keyword } = req.query;

    let condition = {};
    if (keyword) {
      condition.keyword = {
        [Op.like]: `%${keyword}%`,
      };
    }

    const data = await SpektrumModel.findAll({
      where: condition,
      include: [
        {
          model: AturanCf,
          include: [
            {
              model: Gejala,
              attributes: ["id", "kuesioner_gejala", "indikator"],
            },
          ],
          attributes: ["id", "cf_pakar"],
        },
      ],
    });

    // if (!data || data.length < 1) {
    //   return res.status(404).json({ msg: "data tidak ditemukan" });
    // }

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const createSpektrum = async (req, res) => {
  const { namaSpektrum, deskripsi, saran } = req.body;

  const cekSpektrum = await SpektrumModel.findOne({
    where: {
      namaSpektrum: req.body.namaSpektrum,
    },
  });
  if (cekSpektrum)
    return res.status(400).json({ msg: "data spektrum ini telah ada" });

  try {
    if (!namaSpektrum || !deskripsi)
      return res
        .status(400)
        .json({ msg: "nama Spektrum Emosional  dan deskripsi wajib diisi" });

    const data = await SpektrumModel.create({
      namaSpektrum,
      deskripsi,
      saran,
    });

    res.status(201).json({
      msg: "Spektrum Emosional berhasil ditambahkan",
      data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const getSpektrumById = async (req, res) => {
  try {
    const spektrum = await SpektrumModel.findOne({
      where: { id: req.params.id },
    });

    if (!spektrum)
      return res
        .status(404)
        .json({ msg: "data spektrum emosional tidak ditemukan" });

    res.status(200).json(spektrum);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const updateSpektrum = async (req, res) => {
  const { namaSpektrum, deskripsi, saran } = req.body;

  try {
    const spektrum = await SpektrumModel.findOne({
      where: { id: req.params.id },
    });

    if (!spektrum)
      return res
        .status(404)
        .json({ msg: "Spektrum Emosional tidak ditemukan" });

    await SpektrumModel.update(
      {
        namaSpektrum,
        deskripsi,
        saran,
      },
      {
        where: { id: req.params.id },
      },
    );

    res.status(200).json({ msg: "Spektrum Emosional berhasil diupdate" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const deleteSpektrum = async (req, res) => {
  try {
    const spektrum = await SpektrumModel.findOne({
      where: { id: req.params.id },
    });

    if (!spektrum)
      return res
        .status(404)
        .json({ msg: "Data Spektrum Emosional tidak ditemukan" });

    await SpektrumModel.destroy({
      where: { id: req.params.id },
    });

    res.status(200).json({ msg: "Data berhasil dihapus" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};
