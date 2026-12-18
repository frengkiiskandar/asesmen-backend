import { Op } from "sequelize";
import Gejala from "../models/gejalaModel.js";

export const getGejala = async (req, res) => {
  try {
    const data = await Gejala.findAll();

    if (!data || data.length < 1)
      return res.status(404).json({ msg: "data gejala kosong" });

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const findKuesionerGejala = async (req, res) => {
  try {
    const { keyword } = req.params;
    const data = await Gejala.findAll({
      where: {
        kuesioner_gejala: {
          [Op.like]: `%${keyword}%`,
        },
      },
    });
    if (!data)
      return res.status(404).json({ msg: "kuesioner tidak ditemukan" });
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const getGejalaById = async (req, res) => {
  try {
    const data = await Gejala.findOne({
      where: { id: req.params.id },
    });

    if (!data) return res.status(404).json({ msg: "gejala tidak ditemukan" });

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const createGejala = async (req, res) => {
  const { kuesioner_gejala, deskripsi, indikator } = req.body;
  if (!kuesioner_gejala)
    return res.status(400).json({ msg: "data tidak boleh kosong" });

  try {
    const dataGejala = await Gejala.findOne({
      where: {
        kuesioner_gejala: kuesioner_gejala,
      },
    });
    if (dataGejala)
      return res.status(400).json({ msg: "kuesioner telah dimasukkan" });

    const data = await Gejala.create({ kuesioner_gejala, deskripsi, indikator });
    res.status(201).json({ msg: "kuesioner berhasil dibuat", data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const updateGejala = async (req, res) => {
  const { kueseioner_gejala, deskripsi, indikator } = req.body;

  try {
    const find = await Gejala.findOne({
      where: { id: req.params.id },
    });

    if (!find)
      return res.status(404).json({ msg: "kuesioner tidak ditemukan" });

    await Gejala.update(
      { kueseioner_gejala, deskripsi, indikator },
      { where: { id: req.params.id } },
    );

    res.status(200).json({ msg: "kuesioner berhasil diupdate" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const deleteGejala = async (req, res) => {
  try {
    const find = await Gejala.findOne({
      where: { id: req.params.id },
    });

    if (!find)
      return res.status(404).json({ msg: "kuesioner tidak ditemukan" });

    await Gejala.destroy({
      where: { id: req.params.id },
    });

    res.status(200).json({ msg: "kuesioeners berhasil dihapus" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};
