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
  const { nama_gejala, kategori } = req.body;
  if (!nama_gejala)
    return res.status(400).json({ msg: "data tidak boleh kosong" });

  try {
    const dataGejala = await Gejala.findOne({
      where: {
        nama_gejala: nama_gejala,
      },
    });
    if (dataGejala)
      return res.status(400).json({ msg: "data telah dimasukkan sebelumnya" });
    const data = await Gejala.create({ nama_gejala, kategori });
    res.status(201).json({ msg: "gejala berhasil dibuat", data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};

export const updateGejala = async (req, res) => {
  const { nama_gejala, kategori } = req.body;

  try {
    const find = await Gejala.findOne({
      where: { id: req.params.id },
    });

    if (!find) return res.status(404).json({ msg: "gejala tidak ditemukan" });

    await Gejala.update(
      { nama_gejala, kategori },
      { where: { id: req.params.id } },
    );

    res.status(200).json({ msg: "gejala berhasil diupdate" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};


export const deleteGejala = async (req, res) => {
  try {
    const find = await Gejala.findOne({
      where: { id: req.params.id }
    });

    if (!find)
      return res.status(404).json({ msg: "gejala tidak ditemukan" });

    await Gejala.destroy({
      where: { id: req.params.id }
    });

    res.status(200).json({ msg: "gejala berhasil dihapus" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "terjadi kesalahan" });
  }
};
