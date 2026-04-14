import Penyakit from "../models/penyakitModel.js";
import Gejala from "../models/gejalaModel.js";
import PenyakitGejala from "../models/penyakitGejalaModel.js";

import { Op } from "sequelize";

export const getPenyakit = async (req, res) => {
  try {
    const { namaPenyakit } = req.query;

    let condition = {};
    if (namaPenyakit) {
      condition.namaPenyakit = {
        [Op.like]: `%${namaPenyakit}%`,
      };
    }

    const data = await Penyakit.findAll({
      where: condition,
      include: [
        {
          model: PenyakitGejala,
          include: [
            {
              model: Gejala,
              attributes: ["id", "nama_gejala"],
            },
          ],
          attributes: ['id',"cf_pakar"],
        },
      ],
    });

    if (!data || data.length < 1) {
      return res.status(404).json({ msg: "data tidak ditemukan" });
    }

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const createPenyakit = async (req, res) => {
  const { namaPenyakit, deskripsi, pencegahan } = req.body;

  try {
    if (!namaPenyakit || !deskripsi)
      return res
        .status(400)
        .json({ msg: "nama penyakit dan deskripsi wajib diisi" });

    const data = await Penyakit.create({
      namaPenyakit,
      deskripsi,
      pencegahan,
    });

    res.status(201).json({
      msg: "Penyakit berhasil ditambahkan",
      data,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const getPenyakitById = async (req, res) => {
  try {
    const penyakit = await Penyakit.findOne({
      where: { id: req.params.id },
    });

    if (!penyakit)
      return res.status(404).json({ msg: "penyakit tidak ditemukan" });

    res.status(200).json(penyakit);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const updatePenyakit = async (req, res) => {
  const { namaPenyakit, deskripsi, pencegahan } = req.body;

  try {
    const penyakit = await Penyakit.findOne({
      where: { id: req.params.id },
    });

    if (!penyakit)
      return res.status(404).json({ msg: "penyakit tidak ditemukan" });

    await Penyakit.update(
      {
        namaPenyakit,
        deskripsi,
        pencegahan,
      },
      {
        where: { id: req.params.id },
      },
    );

    res.status(200).json({ msg: "penyakit berhasil diupdate" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const deletePenyakit = async (req, res) => {
  try {
    const penyakit = await Penyakit.findOne({
      where: { id: req.params.id },
    });

    if (!penyakit)
      return res.status(404).json({ msg: "penyakit tidak ditemukan" });

    await Penyakit.destroy({
      where: { id: req.params.id },
    });

    res.status(200).json({ msg: "penyakit berhasil dihapus" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};
